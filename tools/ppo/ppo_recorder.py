#!/usr/bin/env python3
"""Record a PPO training run of RL-from-zero with read-only hooks.

Runs the repository's own PPO.main.train on a copy of a YAML config in which only the output paths and the
run name are replaced (and, for a sweep, the values passed with --set, such as clip_coef, update_iterations and
seed). The hooks only read: they copy arrays, run extra forward passes under torch.no_grad, keep the
permutations torch.randperm returns and the norms clip_grad_norm_ returns. They draw no random numbers and
change no parameter, so the run follows the same trajectory as an unrecorded one.

Per update it writes a JSON line of scalars (losses, exact KL to the collecting policy after every minibatch
step, the share of each minibatch the policy clip switched off, ratios outside the clip band, gradient norms)
and saves the policy before the first update and after every update. --level full also stores the rollout,
its GAE, the minibatch order and every sample's probability ratio after every minibatch step.

Usage: ppo_recorder.py --repo <copy of RL-from-zero> --out <run dir> [--config PPO/configs/cartpole_tuned.yaml]
                       [--level full|light] [--set key=value ...]
"""
import argparse
import json
import os
import pathlib
import sys
import time

import numpy as np
import torch
import yaml


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo', required=True)
    p.add_argument('--out', required=True)
    p.add_argument('--config', default='PPO/configs/cartpole_tuned.yaml')
    p.add_argument('--level', choices=['full', 'light'], default='full')
    p.add_argument('--set', action='append', default=[], help='config override, key=value')
    a = p.parse_args()
    repo, out = pathlib.Path(a.repo).resolve(), pathlib.Path(a.out).resolve()
    for sub in ('log', 'snapshots', 'checkpoints'):
        (out / sub).mkdir(parents=True, exist_ok=True)
    os.chdir(repo)
    sys.path.insert(0, str(repo))
    cfg = yaml.safe_load((repo / a.config).read_text())
    overrides = {}
    for kv in a.set:
        key, value = kv.split('=', 1)
        assert key in cfg, f'unknown config key {key}'
        cfg[key] = overrides[key] = yaml.safe_load(value)
    cfg.update(checkpoint_dir=str(out / 'checkpoints'), log_file=str(out / 'train.log'), run_name=out.name, log_to_console=False)
    (out / 'config.yaml').write_text(yaml.safe_dump(cfg, sort_keys=False))

    import PPO.main as M
    from PPO.ppo import agent as A

    np_ = lambda t: t.detach().cpu().numpy()
    st = {'agent': None, 'cur': None, 'updates': 0, 'rollout': [], 'episodes': [], 'ep_len': 0, 'global_step': 0}
    jsonl = open(out / 'log' / 'updates.jsonl', 'w')

    def snapshot(index):
        agent = st['agent']
        torch.save({k: v.detach().cpu().clone() for k, v in agent.model.state_dict().items()}, out / 'snapshots' / f'update_{index:03d}.pt')

    orig_act = A.PPOAgent.act

    def act(self, obs, deterministic=False):
        result = orig_act(self, obs, deterministic=deterministic)
        st['agent'] = self
        st['rollout'].append((np.array(obs, dtype=np.float32, copy=True), np.array(result[0], copy=True), np.array(result[1], copy=True), np.array(result[2], copy=True)))
        return result

    def finalize():
        u = st['cur']
        if u is None:
            return
        snapshot(u['index'])
        steps = u['steps']
        kl = [s['kl'] for s in steps]
        ratio_end = u['ratio_last']
        eps = u['eps']
        rec = {
            'update': u['index'], 'global_step': u['global_step'], 'rollout_length': u['L'], 'epochs': u['epochs'], 'minibatches': len(steps),
            'episodes_ended': u['episodes_ended'], 'episode_returns': u['episode_returns'],
            'window_return': float(np.mean(st['episodes'][-10:])) if st['episodes'] else None,
            'kl_final': kl[-1] if kl else None, 'kl_by_epoch': [kl[min(len(kl) - 1, (e + 1) * u['mb_per_epoch'] - 1)] for e in range(u['epochs'])] if kl else [],
            'kl_max': max(kl) if kl else None,
            'approx_kl_mean': float(np.mean([s['approx_kl'] for s in steps])) if steps else None,
            'clip_frac_by_epoch': [float(np.mean([s['clip_frac'] for s in steps[e * u['mb_per_epoch']:(e + 1) * u['mb_per_epoch']]])) for e in range(u['epochs'])] if steps else [],
            'vclip_frac_by_epoch': [float(np.mean([s['vclip_frac'] for s in steps[e * u['mb_per_epoch']:(e + 1) * u['mb_per_epoch']]])) for e in range(u['epochs'])] if steps else [],
            'outside_band_final': float(np.mean(np.abs(ratio_end - 1.0) > eps)) if ratio_end is not None else None,
            'ratio_min_final': float(ratio_end.min()) if ratio_end is not None else None,
            'ratio_max_final': float(ratio_end.max()) if ratio_end is not None else None,
            'grad_norm_mean': float(np.mean([s['grad_norm'] for s in steps])) if steps else None,
            'grad_norm_clipped_frac': float(np.mean([s['grad_norm'] > u['max_grad_norm'] for s in steps])) if steps else None,
            'loss_policy': float(np.mean([s['loss_policy'] for s in steps])) if steps else None,
            'loss_value': float(np.mean([s['loss_value'] for s in steps])) if steps else None,
            'entropy': float(np.mean([s['entropy'] for s in steps])) if steps else None,
            'logprob_check_max_abs': u['logprob_check'],
        }
        jsonl.write(json.dumps(rec) + '\n')
        jsonl.flush()
        if a.level == 'full':
            np.savez_compressed(out / 'log' / f'update_{u["index"]:03d}.npz',
                                obs=u['obs'], actions=u['actions'], old_logp=u['old_logp'], values=u['values'], rewards=u['rewards'],
                                dones=u['dones'], terms=u['terms'], next_values=u['next_values'], adv=u['adv'], returns=u['returns'],
                                old_probs=u['old_probs'], new_probs=u['new_probs'] if u['new_probs'] is not None else np.zeros(0),
                                perms=np.stack(u['perms']) if u['perms'] else np.zeros(0),
                                ratio_after=np.stack(u['ratio_after']).astype(np.float32) if u['ratio_after'] else np.zeros(0),
                                kl_after=np.array(kl, dtype=np.float64),
                                clip_active=np.concatenate(u['clip_active']) if u['clip_active'] else np.zeros(0, dtype=bool),
                                adv_norm=np.concatenate(u['adv_norm']) if u['adv_norm'] else np.zeros(0),
                                mb_ratio_before=np.concatenate(u['mb_ratio_before']) if u['mb_ratio_before'] else np.zeros(0),
                                grad_norm=np.array([s['grad_norm'] for s in steps]), vclip_frac=np.array([s['vclip_frac'] for s in steps]))
        st['cur'] = None

    orig_gae = A.PPOAgent.compute_gae

    def gae(rewards, dones, values, next_value, gamma, gae_lambda, *, next_values=None, terminations=None):
        adv, ret = orig_gae(rewards, dones, values, next_value, gamma, gae_lambda, next_values=next_values, terminations=terminations)
        finalize()
        agent = st['agent']
        if st['updates'] == 0:
            snapshot(0)
        rollout, st['rollout'] = st['rollout'], []
        L = len(rollout)
        assert L == rewards.shape[0] and rewards.shape[1] == 1, 'expects one environment'
        ended, ep_returns = 0, []
        for t in range(L):
            st['ep_len'] += 1
            if dones[t, 0]:
                st['episodes'].append(st['ep_len'])
                ep_returns.append(st['ep_len'])
                st['ep_len'] = 0
                ended += 1
        st['global_step'] += L
        st['updates'] += 1
        mb_size = int(cfg['minibatch_size'])
        st['cur'] = {
            'index': st['updates'], 'global_step': st['global_step'], 'L': L, 'epochs': int(cfg['update_iterations']),
            'mb_per_epoch': (L + mb_size - 1) // mb_size, 'eps': float(agent.clip_coef), 'max_grad_norm': float(agent.max_grad_norm),
            'episodes_ended': ended, 'episode_returns': ep_returns,
            'obs': np.concatenate([r[0] for r in rollout]).astype(np.float32), 'actions': np.concatenate([r[1] for r in rollout]).astype(np.int64),
            'old_logp': np.concatenate([r[2] for r in rollout]).astype(np.float32), 'values': np.asarray(values).reshape(-1).astype(np.float32),
            'rewards': np.asarray(rewards).reshape(-1).astype(np.float32), 'dones': np.asarray(dones).reshape(-1).astype(np.float32),
            'terms': np.asarray(terminations).reshape(-1).astype(np.float32), 'next_values': np.asarray(next_values).reshape(-1).astype(np.float32),
            'adv': np.asarray(adv).reshape(-1).astype(np.float32), 'returns': np.asarray(ret).reshape(-1).astype(np.float32),
            'perms': [], 'steps': [], 'ratio_after': [], 'clip_active': [], 'adv_norm': [], 'mb_ratio_before': [],
            'old_probs': None, 'new_probs': None, 'logprob_check': None, 'mb': 0, 'ratio_last': None,
        }
        return adv, ret

    orig_update = A.PPOAgent.update

    def update(self, batch):
        u = st['cur']
        dev = self.device
        if u['mb'] == 0:
            u['obs_t'] = torch.as_tensor(u['obs'], dtype=torch.float32, device=dev)
            u['act_t'] = torch.as_tensor(u['actions'], dtype=torch.int64, device=dev)
            u['old_logp_t'] = torch.as_tensor(u['old_logp'], dtype=torch.float32, device=dev)
            with torch.no_grad():
                logits, _ = self.model(u['obs_t'])
                u['old_logsm'] = torch.log_softmax(logits, -1)
            recomputed = u['old_logsm'].gather(1, u['act_t'][:, None])[:, 0]
            u['logprob_check'] = float((recomputed - u['old_logp_t']).abs().max())
            u['old_probs'] = np_(u['old_logsm'].exp()).astype(np.float32)
        eps = self.clip_coef
        with torch.no_grad():
            logits_b, v_b = self.model(batch.obs)
            lp_b = torch.log_softmax(logits_b, -1).gather(1, batch.actions[:, None])[:, 0]
        adv = batch.advantages
        adv_n = (adv - adv.mean()) / (adv.std(unbiased=False) + 1e-8)
        r_b = torch.exp(lp_b - batch.logprobs)
        clip_active = ((adv_n > 0) & (r_b > 1 + eps)) | ((adv_n < 0) & (r_b < 1 - eps))
        v_clipped = batch.values + (v_b - batch.values).clamp(-eps, eps)
        vclip_active = ((v_clipped - batch.returns) ** 2 > (v_b - batch.returns) ** 2) & ((v_b - batch.values).abs() > eps)
        st['grad_norm'] = None
        stats = orig_update(self, batch)
        with torch.no_grad():
            logits_all, _ = self.model(u['obs_t'])
            logsm = torch.log_softmax(logits_all, -1)
            ratio_all = torch.exp(logsm.gather(1, u['act_t'][:, None])[:, 0] - u['old_logp_t'])
            kl = float((u['old_logsm'].exp() * (u['old_logsm'] - logsm)).sum(-1).mean())
        u['steps'].append({'kl': kl, 'approx_kl': stats['stats/approx_kl'], 'clip_frac': float(clip_active.float().mean()), 'vclip_frac': float(vclip_active.float().mean()),
                           'grad_norm': st['grad_norm'], 'loss_policy': stats['loss/policy'], 'loss_value': stats['loss/value'], 'entropy': stats['stats/entropy']})
        if a.level == 'full':
            u['ratio_after'].append(np_(ratio_all).astype(np.float32))
            u['clip_active'].append(np_(clip_active))
            u['adv_norm'].append(np_(adv_n).astype(np.float32))
            u['mb_ratio_before'].append(np_(r_b).astype(np.float32))
        u['new_probs'] = np_(logsm.exp()).astype(np.float32)
        u['ratio_last'] = np_(ratio_all).astype(np.float32)
        u['mb'] += 1
        return stats

    orig_randperm = torch.randperm

    def randperm(*args, **kwargs):
        t = orig_randperm(*args, **kwargs)
        if st['cur'] is not None:
            st['cur']['perms'].append(np_(t).astype(np.int32))
        return t

    orig_clip = torch.nn.utils.clip_grad_norm_

    def clip_grad_norm_(parameters, max_norm, *args, **kwargs):
        norm = orig_clip(parameters, max_norm, *args, **kwargs)
        st['grad_norm'] = float(norm)
        return norm

    A.PPOAgent.act = act
    A.PPOAgent.compute_gae = staticmethod(gae)
    A.PPOAgent.update = update
    torch.randperm = randperm
    torch.nn.utils.clip_grad_norm_ = clip_grad_norm_
    t0 = time.time()
    result = M.train(config=str(out / 'config.yaml'))
    finalize()
    jsonl.close()
    (out / 'log' / 'episodes.json').write_text(json.dumps(st['episodes']))
    (out / 'result.json').write_text(json.dumps({'result': {k: (float(v) if isinstance(v, (int, float, np.floating)) else v) for k, v in result.items()},
                                                 'updates': st['updates'], 'episodes': len(st['episodes']), 'seconds': round(time.time() - t0, 1),
                                                 'level': a.level, 'overrides': overrides, 'torch': torch.__version__}, indent=1))
    print(json.dumps({'updates': st['updates'], 'global_step': st['global_step'], 'episodes': len(st['episodes']), 'seconds': round(time.time() - t0, 1)}))


if __name__ == '__main__':
    main()
