"""Record an A3C LunarLander training run from inside the repository's own worker processes.

The hooks only read values: they make no extra random draws and change no weights,
gradients or optimizer state. Spawned workers import this module by name, so it must be
on PYTHONPATH. Each worker writes one JSON line per gradient update and per episode.

Environment: A3C_RECORD_DIR (output folder), A3C_RECORD_LEVEL (full or light).
"""
import json
import os
import time
from dataclasses import asdict


def _r(value, digits=6):
    return float(f'{float(value):.{digits}g}')


def _rl(values, digits=6):
    return [_r(v, digits) for v in values]


def recording_worker(worker_id, cfg, shared_agent, global_step, result_queue, stop_event):
    import gymnasium as gym
    import torch
    import A3C.a3c.agent as agent_module
    import A3C.a3c.worker as worker_module

    out_dir = os.environ['A3C_RECORD_DIR']
    full = os.environ.get('A3C_RECORD_LEVEL', 'full') == 'full'
    os.makedirs(out_dir, exist_ok=True)
    log = open(os.path.join(out_dir, f'worker_{worker_id}.jsonl'), 'w', buffering=1 << 20)

    def write(obj):
        log.write(json.dumps(obj, separators=(',', ':')) + '\n')

    optimizer = shared_agent.optimizer
    first_param = optimizer.param_groups[0]['params'][0]

    def version():
        """Global count of applied optimizer steps (shared Adam step counter)."""
        return int(optimizer.state[first_param]['step'].item())

    rec = {'episode': -1, 'episode_step': 0, 'native_return': 0.0, 'steps': [], 'acts': [], 'sync_version': None,
           'returns': None, 'loss': None, 'lr': None, 'grad_norm': None, 'step': None, 'updates': 0}

    class Recorder(gym.Wrapper):
        """Outermost wrapper: passes every value through unchanged and logs it."""

        def reset(self, **kwargs):
            obs, info = self.env.reset(**kwargs)
            rec['episode'] += 1
            rec['episode_step'] = 0
            rec['native_return'] = 0.0
            if full:
                base = self.env.unwrapped
                polys = base.sky_polys
                terrain = [[_r(p[0][0], 5), _r(p[0][1], 5)] for p in polys] + [[_r(polys[-1][1][0], 5), _r(polys[-1][1][1], 5)]]
                pos = base.lander.position
                write({'kind': 'episode_start', 'worker': worker_id, 'episode': rec['episode'], 'terrain': terrain,
                       'helipad': [_r(base.helipad_x1, 5), _r(base.helipad_x2, 5), _r(base.helipad_y, 5)],
                       'start': [_r(pos.x, 5), _r(pos.y, 5)], 'version': version(), 't': time.monotonic()})
            return obs, info

        def step(self, action):
            obs, reward, terminated, truncated, info = self.env.step(action)
            base = self.env.unwrapped
            rec['episode_step'] += 1
            native = float(info.get('native_reward', reward))
            rec['native_return'] += native
            pos = base.lander.position
            rec['steps'].append([rec['episode'], rec['episode_step'], _r(pos.x, 5), _r(pos.y, 5), _r(base.lander.angle, 5),
                                 int(action), _r(reward), _r(native), int(bool(terminated)), int(bool(truncated)),
                                 int(obs[6] > 0.5), int(obs[7] > 0.5)])
            if terminated or truncated:
                game_over = bool(base.game_over)
                awake = bool(base.lander.awake)
                out_of_bounds = abs(float(obs[0])) >= 1.0
                landed = bool(terminated and not truncated and not game_over and not awake and not out_of_bounds)
                write({'kind': 'episode_end', 'worker': worker_id, 'episode': rec['episode'], 'length': rec['episode_step'],
                       'native_return': _r(rec['native_return']), 'terminated': bool(terminated), 'truncated': bool(truncated),
                       'landed': landed, 'on_pad': bool(landed and base.helipad_x1 <= pos.x <= base.helipad_x2),
                       'crash': game_over, 'out_of_bounds': out_of_bounds, 'global_step': int(global_step.value),
                       'version': version(), 't': time.monotonic()})
            return obs, reward, terminated, truncated, info

    original_make_env = worker_module.make_env

    def make_env(*args, **kwargs):
        return Recorder(original_make_env(*args, **kwargs))

    worker_module.make_env = make_env

    original_new_local = shared_agent.new_local_model

    def new_local_model():
        with shared_agent._lock():
            local = original_new_local()
            rec['sync_version'] = version()
        original_act = local.act

        def act(obs, deterministic=False):
            if full:
                with torch.no_grad():
                    logits, value = local.forward(obs)
                    probs = torch.softmax(logits, dim=-1).reshape(-1)
                rec['acts'].append((obs.detach().reshape(-1).tolist(), probs.tolist(), float(value.reshape(-1)[0])))
            return original_act(obs, deterministic=deterministic)

        local.act = act
        return local

    shared_agent.new_local_model = new_local_model

    original_compute_returns = worker_module.compute_returns

    def compute_returns(rewards, dones, last_value, gamma, *, terminations=None, next_values_sequence=None):
        out = original_compute_returns(rewards, dones, last_value, gamma, terminations=terminations,
                                       next_values_sequence=next_values_sequence)
        if full:
            rec['returns'] = {
                'rewards': rewards.reshape(-1).tolist(), 'returns': out.reshape(-1).tolist(),
                'boundaries': [int(x) for x in dones.reshape(-1).tolist()],
                'terminations': [int(x) for x in terminations.reshape(-1).tolist()] if terminations is not None else None,
                'endpoints': next_values_sequence.reshape(-1).tolist() if next_values_sequence is not None else None,
                'last_value': float(torch.as_tensor(last_value).reshape(-1)[0]),
            }
        return out

    worker_module.compute_returns = compute_returns

    original_compute_loss = shared_agent.compute_loss

    def compute_loss(advantages, log_probs, values, returns, entropies, entropy_coef=None, normalize_advantages=False):
        loss, stats = original_compute_loss(advantages=advantages, log_probs=log_probs, values=values, returns=returns,
                                            entropies=entropies, entropy_coef=entropy_coef,
                                            normalize_advantages=normalize_advantages)
        coef = shared_agent.entropy_coef if entropy_coef is None else float(entropy_coef)
        entry = {'entropy_coef': coef, 'normalize': bool(normalize_advantages), 'stats': asdict(stats)}
        if full:
            adv = advantages.detach()
            norm = (adv - adv.mean()) / (adv.std(unbiased=False) + 1e-8) if normalize_advantages else adv
            entry.update({'advantages': adv.reshape(-1).tolist(), 'normalized': norm.reshape(-1).tolist(),
                          'values': values.detach().reshape(-1).tolist(), 'log_probs': log_probs.detach().reshape(-1).tolist(),
                          'entropies': entropies.detach().reshape(-1).tolist()})
        rec['loss'] = entry
        return loss, stats

    shared_agent.compute_loss = compute_loss

    original_clip = agent_module.clip_grad_norm_

    def clip_grad_norm_(parameters, max_norm, *args, **kwargs):
        total = original_clip(parameters, max_norm, *args, **kwargs)
        rec['grad_norm'] = float(total)
        return total

    agent_module.clip_grad_norm_ = clip_grad_norm_

    original_step = optimizer.step

    def step(*args, **kwargs):
        # Runs inside apply_gradients, under the shared update lock.
        before = version()
        inputs = None
        if full and rec['acts']:
            inputs = torch.tensor([a[0] for a in rec['acts']], dtype=torch.float32)
            with torch.no_grad():
                logits_b, values_b = shared_agent.model(inputs)
                probs_b = torch.softmax(logits_b, dim=-1)
        result = original_step(*args, **kwargs)
        after = version()
        entry = {'version_before': before, 'version_after': after}
        if inputs is not None:
            with torch.no_grad():
                logits_a, values_a = shared_agent.model(inputs)
                probs_a = torch.softmax(logits_a, dim=-1)
            entry.update({'probs_before': probs_b.tolist(), 'values_before': values_b.reshape(-1).tolist(),
                          'probs_after': probs_a.tolist(), 'values_after': values_a.reshape(-1).tolist()})
        rec['step'] = entry
        return result

    optimizer.step = step

    original_apply = shared_agent.apply_gradients

    def apply_gradients(local_model, learning_rate=None, sync=True):
        rec['lr'] = learning_rate
        rec['step'] = None
        ok = original_apply(local_model, learning_rate=learning_rate, sync=sync)
        step_entry = rec['step'] or {}
        out = {'kind': 'update', 'worker': worker_id, 'n': rec['updates'], 'applied': bool(ok),
               'sync_version': rec['sync_version'], 'version_before': step_entry.get('version_before'),
               'version_after': step_entry.get('version_after'), 'global_step': int(global_step.value),
               't': time.monotonic(), 'lr': None if learning_rate is None else _r(learning_rate),
               'grad_norm': None if rec['grad_norm'] is None else _r(rec['grad_norm']),
               'entropy_coef': _r(rec['loss']['entropy_coef']) if rec['loss'] else None,
               'stats': {k: _r(v) for k, v in (rec['loss'] or {}).get('stats', {}).items()},
               'rollout': len(rec['steps'])}
        if full:
            loss, returns = rec['loss'] or {}, rec['returns'] or {}
            out.update({
                'obs': [_rl(a[0], 5) for a in rec['acts']], 'probs_local': [_rl(a[1]) for a in rec['acts']],
                'values_local': _rl([a[2] for a in rec['acts']]), 'steps': rec['steps'],
                'returns': _rl(returns.get('returns', [])), 'rewards': _rl(returns.get('rewards', [])),
                'bootstrap': _r(returns['last_value']) if 'last_value' in returns else None,
                'terminations': returns.get('terminations'), 'boundaries': returns.get('boundaries'),
                'advantages': _rl(loss.get('advantages', [])), 'normalized': _rl(loss.get('normalized', [])),
                'log_probs': _rl(loss.get('log_probs', [])), 'entropies': _rl(loss.get('entropies', [])),
                'probs_before': [_rl(p) for p in step_entry.get('probs_before', [])],
                'values_before': _rl(step_entry.get('values_before', [])),
                'probs_after': [_rl(p) for p in step_entry.get('probs_after', [])],
                'values_after': _rl(step_entry.get('values_after', [])),
            })
        write(out)
        rec['updates'] += 1
        rec['sync_version'] = step_entry.get('version_after', rec['sync_version'])
        rec['acts'], rec['steps'], rec['returns'], rec['loss'], rec['grad_norm'] = [], [], None, None, None
        return ok

    shared_agent.apply_gradients = apply_gradients

    try:
        return worker_module.worker_process(worker_id, cfg, shared_agent, global_step, result_queue, stop_event)
    finally:
        log.close()
