#!/usr/bin/env python3
"""Train TRPO with the repository's own train() while recording every update, read-only.

The hooks only read values: they draw no random numbers and leave every weight, gradient
and optimizer state as the run computed it, so a recorded run matches an unrecorded run with
the same seed and thread settings. Probes evaluate the policy at other parameters along the
update direction and the plain gradient, then restore the accepted parameters bit for bit.

Recorded per update (--level full): the rollout (observations, actions, rewards, terminations,
time limits, final observations), advantages before and after normalization, returns, old values,
action probabilities before and after the step, conjugate-gradient residuals, the step size,
every line-search attempt, quadratic predictions, probes, and a policy and value snapshot.
--level light keeps the scalars and snapshots only.

Usage: trpo_recorder.py --repo <RL-from-zero copy> --config TRPO/configs/acrobot.yaml --out <dir>
                        [--level full|light] [--max-kl 0.01] [--seed 0] [--name <run name>]
Run with OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 and WANDB_MODE=offline.
"""
import argparse
import json
import os
import pathlib
import re
import sys
import time

import numpy as np

PROBE_FRACTIONS = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 2.0, 2.5, 3.0]


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo', type=pathlib.Path, required=True)
    p.add_argument('--config', required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--level', choices=['full', 'light'], default='full')
    p.add_argument('--max-kl', type=float)
    p.add_argument('--seed', type=int)
    p.add_argument('--name', default='trpo-recorded')
    a = p.parse_args()
    out = a.out.resolve()
    (out / 'log').mkdir(parents=True, exist_ok=True)
    (out / 'snapshots').mkdir(exist_ok=True)
    os.chdir(a.repo)
    sys.path.insert(0, str(a.repo.resolve()))

    import torch
    np_ = lambda t: t.detach().cpu().numpy()
    import TRPO.main as trpo_main
    import TRPO.trpo.agent as agent_mod
    from TRPO.trpo.agent import TRPOAgent, _flat_grad, _flat_params, _set_params

    # Config copy: only outputs (and the sweep's max_kl and seed) change.
    text = pathlib.Path(a.config).read_text()
    def setline(key, value):
        nonlocal text
        new, n = re.subn(rf'^{key}:.*$', f'{key}: {value}', text, flags=re.M)
        assert n == 1, key
        text = new
    setline('checkpoint_dir', str(out / 'checkpoints'))
    setline('log_file', str(out / 'train.log'))
    setline('inference_model_path', str(out / 'checkpoints' / 'best.pt'))
    setline('run_name', a.name)
    if a.max_kl is not None:
        setline('max_kl', a.max_kl)
    if a.seed is not None:
        setline('seed', a.seed)
    cfg_path = out / 'config.yaml'
    cfg_path.write_text(text)

    steps_log = []          # per vector step: what the environment returned
    episode_log = []        # completed episodes
    state = {'update': 0, 'global_step': 0, 'returns': None, 'lengths': None}
    scalars = open(out / 'log' / 'updates.jsonl', 'w')

    class RecordingVecEnv:
        def __init__(self, env):
            self._env = env

        def __getattr__(self, name):
            return getattr(self._env, name)

        def reset(self, *args, **kwargs):
            obs, info = self._env.reset(*args, **kwargs)
            self._obs = np.array(obs, dtype=np.float32, copy=True)
            n = obs.shape[0]
            state['returns'] = np.zeros(n); state['lengths'] = np.zeros(n, dtype=np.int64)
            return obs, info

        def step(self, actions):
            prev = self._obs
            obs, rewards, terminated, truncated, infos = self._env.step(actions)
            final = np.full_like(prev, np.nan)
            ended = np.logical_or(terminated, truncated)
            fo = infos.get('final_obs', infos.get('final_observation'))
            if fo is not None:
                for i in np.flatnonzero(ended):
                    if fo[i] is not None:
                        final[i] = np.asarray(fo[i], dtype=np.float32)
            state['global_step'] += len(rewards)
            state['returns'] += rewards; state['lengths'] += 1
            for i in np.flatnonzero(ended):
                episode_log.append({'env': int(i), 'end_global_step': state['global_step'], 'update': state['update'],
                                    'return': float(state['returns'][i]), 'length': int(state['lengths'][i]),
                                    'terminated': bool(terminated[i]), 'truncated': bool(truncated[i])})
                state['returns'][i] = 0.0; state['lengths'][i] = 0
            if a.level == 'full':
                steps_log.append({'obs': prev, 'actions': np.array(actions, copy=True), 'rewards': np.array(rewards, dtype=np.float32, copy=True),
                                  'terminated': np.array(terminated, copy=True), 'truncated': np.array(truncated, copy=True), 'final_obs': final})
            self._obs = np.array(obs, dtype=np.float32, copy=True)
            return obs, rewards, terminated, truncated, infos

    original_make = trpo_main.make_vec_env
    trpo_main.make_vec_env = lambda *args, **kwargs: RecordingVecEnv(original_make(*args, **kwargs))

    def recording_cg(Avp, b, iters, rec, residual_tol=1e-10):
        # Same operations as agent._conjugate_gradient, plus reads of the residual.
        x = torch.zeros_like(b)
        r = b.clone()
        p_ = b.clone()
        rdotr = torch.dot(r, r)
        residuals = [float(rdotr)]
        for _ in range(iters):
            Avp_p = Avp(p_)
            alpha = rdotr / (torch.dot(p_, Avp_p) + 1e-8)
            x = x + alpha * p_
            r = r - alpha * Avp_p
            new_rdotr = torch.dot(r, r)
            residuals.append(float(new_rdotr))
            if new_rdotr < residual_tol:
                break
            beta = new_rdotr / (rdotr + 1e-8)
            p_ = r + beta * p_
            rdotr = new_rdotr
        rec['cg_residuals'] = residuals
        return x

    def recording_line_search(self, apply_step, prev_params, full_step, loss_before, obs, actions, advantages, old_log_probs, old_params, rec):
        # Same operations as TRPOAgent._line_search, plus a record of every attempt.
        attempts = []
        rec['line_search'] = attempts
        step_frac = 1.0
        for attempt in range(1, self.line_search_steps + 1):
            step = full_step * step_frac
            apply_step(step)
            with torch.no_grad():
                log_prob = self.policy.log_prob(obs, actions)
                ratio = torch.exp(log_prob - old_log_probs)
                entropy = self.policy.entropy(obs).mean()
                loss_pi = -(ratio * advantages).mean() - self.entropy_coef * entropy
                kl = self.policy.kl(obs, *old_params).mean()
            loss_val = float(loss_pi.item())
            kl_val = float(kl.item())
            ok = loss_val <= loss_before and kl_val <= self.max_kl
            attempts.append({'fraction': step_frac, 'kl': kl_val, 'improvement': loss_before - loss_val, 'accepted': ok})
            if ok:
                return True, kl_val, loss_val, attempt
            step_frac *= self.line_search_coef
        _set_params(self.policy, prev_params)
        return False, 0.0, loss_before, self.line_search_steps

    def snapshot(tag):
        torch.save({'policy_state_dict': agent_ref['agent'].policy.state_dict(), 'value_state_dict': agent_ref['agent'].value_fn.state_dict(),
                    'update': state['update'], 'global_step': state['global_step']}, out / 'snapshots' / f'{tag}.pt')

    agent_ref = {}

    def recording_update(self, batch):
        if 'agent' not in agent_ref:
            agent_ref['agent'] = self
            snapshot('update_000')
        rec = {'update': state['update'] + 1, 'global_step': state['global_step']}
        t0 = time.time()
        obs = batch.obs.to(self.device)
        actions = batch.actions.to(self.device)
        old_log_probs = batch.logprobs.to(self.device)
        returns = batch.returns.to(self.device)
        advantages = batch.advantages.to(self.device)
        raw_advantages = advantages.detach().clone()

        if self.normalize_advantages:
            advantages = (advantages - advantages.mean()) / (advantages.std() + 1e-8)

        with torch.no_grad():
            old_params = self.policy.detached_params(obs)

        def surrogate():
            log_prob = self.policy.log_prob(obs, actions)
            ratio = torch.exp(log_prob - old_log_probs)
            entropy = self.policy.entropy(obs).mean()
            loss_pi = -(ratio * advantages).mean() - self.entropy_coef * entropy
            return loss_pi, entropy

        loss_pi, entropy = surrogate()
        loss_grad = _flat_grad(loss_pi, self.policy.parameters(), retain_graph=True)

        def fisher_vector_product(vec):
            kl_value = self.policy.kl(obs, *old_params).mean()
            grads = torch.autograd.grad(kl_value, self.policy.parameters(), create_graph=True)
            flat_grad_kl = torch.cat([g.contiguous().view(-1) for g in grads])
            grad_vec = torch.dot(flat_grad_kl, vec)
            hvp = torch.autograd.grad(grad_vec, self.policy.parameters())
            flat_hvp = torch.cat([g.contiguous().view(-1) for g in hvp])
            return flat_hvp + self.cg_damping * vec

        step_direction = recording_cg(fisher_vector_product, -loss_grad, self.cg_iters, rec)
        shs = torch.dot(step_direction, fisher_vector_product(step_direction))
        step_scale = torch.sqrt((2.0 * self.max_kl) / (shs + 1e-8))
        full_step = step_direction * step_scale
        prev_params = _flat_params(self.policy)

        def apply_step(step):
            _set_params(self.policy, prev_params + step)

        loss_before = loss_pi.item()
        # Quadratic predictions from values the update already computed.
        ss = float(torch.dot(step_direction, step_direction))
        rec.update({'grad_norm': float(loss_grad.norm()), 'shs_damped': float(shs), 'sts': ss, 'step_scale': float(step_scale),
                    'damping': self.cg_damping, 'max_kl': self.max_kl, 'full_step_norm': float(full_step.norm()),
                    'pred_kl_damped': 0.5 * float(step_scale) ** 2 * float(shs),
                    'pred_kl_undamped': 0.5 * float(step_scale) ** 2 * (float(shs) - self.cg_damping * ss),
                    'pred_improvement': float(-torch.dot(loss_grad, full_step)),
                    'cos_grad_step': float(torch.dot(-loss_grad, step_direction) / (loss_grad.norm() * step_direction.norm() + 1e-12)),
                    'loss_before': loss_before, 'entropy_before': float(entropy.detach())})

        success, kl_val, loss_after, steps_taken = recording_line_search(
            self, apply_step, prev_params, full_step, loss_before, obs, actions, advantages, old_log_probs, old_params, rec)

        if not success:
            _set_params(self.policy, prev_params)

        # ---- read-only analysis of the accepted step, then probes; parameters restored bit for bit ----
        accepted = _flat_params(self.policy).clone()
        with torch.no_grad():
            logits_old = old_params[0] if self.discrete else None
            p_old = torch.softmax(logits_old, dim=-1) if self.discrete else None
            kl_states = self.policy.kl(obs, *old_params)
            if self.discrete:
                p_new = torch.softmax(self.policy(obs), dim=-1)
                flips = int((p_old.argmax(-1) != p_new.argmax(-1)).sum())
                top2 = torch.topk(p_old, 2, dim=-1).values
                rec.update({'argmax_flips': flips, 'max_prob_change': float((p_new - p_old).abs().max()),
                            'near_ties_old': int(((top2[:, 0] - top2[:, 1]) < 0.05).sum())})
            entropy_after = float(self.policy.entropy(obs).mean())
        q = np.quantile(np_(kl_states), [0.5, 0.9, 0.99, 1.0])
        rec.update({'success': bool(success), 'kl': kl_val, 'line_search_steps': steps_taken, 'loss_after': loss_after,
                    'improvement': loss_before - loss_after, 'entropy_after': entropy_after,
                    'kl_state_quantiles': [float(x) for x in q], 'states': int(obs.shape[0])})

        def probe(params):
            _set_params(self.policy, params)
            with torch.no_grad():
                log_prob = self.policy.log_prob(obs, actions)
                ratio = torch.exp(log_prob - old_log_probs)
                ent = self.policy.entropy(obs).mean()
                loss = -(ratio * advantages).mean() - self.entropy_coef * ent
                kl = self.policy.kl(obs, *old_params).mean()
            return {'kl': float(kl), 'improvement': loss_before - float(loss)}

        rec['probe_natural'] = [dict(fraction=f, **probe(prev_params + f * full_step)) for f in PROBE_FRACTIONS]
        _set_params(self.policy, prev_params)
        d = -loss_grad
        dfd = float(torch.dot(d, fisher_vector_product(d)))
        scale_g = float(np.sqrt(2.0 * self.max_kl / (dfd + 1e-8)))
        equal = float(full_step.norm() / (d.norm() + 1e-12))
        rec['probe_gradient'] = {'dfd_damped': dfd, 'scale_to_pred_kl': scale_g, 'scale_equal_norm': equal,
                                 'pred_kl': probe(prev_params + scale_g * d), 'equal_norm': probe(prev_params + equal * d),
                                 'curve': [dict(fraction=f, **probe(prev_params + f * scale_g * d)) for f in PROBE_FRACTIONS]}
        _set_params(self.policy, accepted)
        assert torch.equal(_flat_params(self.policy), accepted)

        if a.level == 'full':
            with torch.no_grad():
                p_after = torch.softmax(self.policy(obs), dim=-1) if self.discrete else None
            n_env = len(steps_log[-1]['rewards'])
            window = steps_log[-(obs.shape[0] // n_env):]
            np.savez_compressed(
                out / 'log' / f'update_{rec["update"]:03d}.npz',
                obs=np.stack([w['obs'] for w in window]), actions=np.stack([w['actions'] for w in window]),
                rewards=np.stack([w['rewards'] for w in window]), terminated=np.stack([w['terminated'] for w in window]),
                truncated=np.stack([w['truncated'] for w in window]), final_obs=np.stack([w['final_obs'] for w in window]),
                batch_obs=np_(obs), adv_raw=np_(raw_advantages), adv_norm=np_(advantages), returns=np_(returns),
                values_old=np_(batch.values) if batch.values is not None else np.zeros(0),
                logprob_old=np_(old_log_probs), p_old=np_(p_old) if p_old is not None else np.zeros(0),
                p_new=np_(p_after) if p_after is not None else np.zeros(0), kl_states=np_(kl_states))
            del steps_log[:]

        # ---- the repository's value fit, unchanged ----
        value_loss = torch.tensor(0.0, device=self.device)
        for _ in range(self.vf_iters):
            value_pred = self.value_fn(obs)
            value_loss = 0.5 * (value_pred - returns).pow(2).mean()
            self.value_optimizer.zero_grad()
            value_loss.backward()
            self.value_optimizer.step()

        state['update'] += 1
        rec['value_loss'] = float(value_loss.item())
        rec['seconds'] = time.time() - t0
        snapshot(f'update_{state["update"]:03d}')
        scalars.write(json.dumps(rec) + '\n'); scalars.flush()

        return {
            "loss/policy": float(loss_before),
            "loss/value": float(value_loss.item()),
            "stats/kl": float(kl_val),
            "stats/entropy": float(entropy.item()),
            "stats/line_search_steps": float(steps_taken),
            "stats/line_search_success": 1.0 if success else 0.0,
        }

    TRPOAgent.update = recording_update
    t0 = time.time()
    trpo_main.train(config=str(cfg_path))
    scalars.close()
    with open(out / 'log' / 'episodes.json', 'w') as f:
        json.dump(episode_log, f)
    with open(out / 'result.json', 'w') as f:
        json.dump({'updates': state['update'], 'global_step': state['global_step'], 'episodes': len(episode_log),
                   'seconds': time.time() - t0, 'level': a.level, 'config': str(cfg_path)}, f, indent=1)
    print(json.dumps({'updates': state['update'], 'global_step': state['global_step'], 'episodes': len(episode_log), 'seconds': round(time.time() - t0, 1)}))


if __name__ == '__main__':
    main()
