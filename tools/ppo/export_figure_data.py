#!/usr/bin/env python3
"""Export the PPO post's figure data from a recorded run and its sweep.

Reads a --level full run of ppo_recorder.py and the sweep's --level light runs (folders named
clip<eps|off>_e<epochs>_s<seed>), flies saved policies with the repository's own agent and Gymnasium's
CartPole-v1, and writes:
  ppo-update-steps.json  three featured updates, minibatch step by minibatch step: the rollout, GAE, the
                         probability ratio of 600 randomly drawn samples after every second step, which samples
                         the policy clip switched off in each epoch, the exact KL to the collecting policy
  ppo-timeline.json      every update's scalars, and every saved policy flown from 20 fixed test starts,
                         sampling and greedy, with full flights for 5 starts on every second policy
  ppo-sweep.json         each sweep run's per-update scalars and its final policy on 100 held-out episodes
Statistics always use every sample of an update; the 600 drawn samples are only for drawing.

Usage: export_ppo_figure_data.py --repo <copy of RL-from-zero> --full <run dir> --sweep <dir> --out <dir> [--workers 24]
"""
import argparse
import base64
import json
import math
import pathlib
import sys
from concurrent.futures import ProcessPoolExecutor

import numpy as np

TEST_SEEDS = list(range(70000, 70020))      # fixed test starts for the training explorer
FLIGHT_SEEDS = TEST_SEEDS[:5]               # starts whose full flights are stored
HELD_OUT = (1000, 2000)                     # the README's two 100-episode evaluation ranges
FEATURED = (1, 61, 119)                     # first update, one in the middle, the late update with most samples outside the band
DRAWN = 600                                 # samples drawn for the scatter
SCALE = 10000                               # int16 fixed point for angles and positions (radians, metres)


def b64(array, dtype):
    return base64.b64encode(np.ascontiguousarray(np.asarray(array, dtype=dtype)).tobytes()).decode()


def r6(x):
    return float(f'{float(x):.6g}')


_W = {}


def _init(repo):
    sys.path.insert(0, repo)
    import gymnasium as gym
    import torch
    from PPO.ppo.agent import PPOAgent
    torch.set_num_threads(1)
    _W.update(gym=gym, torch=torch, PPOAgent=PPOAgent, env=gym.make('CartPole-v1'), agents={})


def _agent(path):
    if path not in _W['agents']:
        torch = _W['torch']
        agent = _W['PPOAgent'](4, 2, [64, 64], 'tanh', 3e-4, 0.2, 0.0, 0.5, 0.5, 'cpu')
        state = torch.load(path, weights_only=False)
        agent.model.load_state_dict(state.get('model_state_dict', state))
        agent.model.eval()
        _W['agents'] = {path: agent}
    return _W['agents'][path]


def _episode(path, seed, greedy, keep_path):
    env, torch = _W['env'], _W['torch']
    agent = _agent(path)
    torch.manual_seed(seed)
    obs, _ = env.reset(seed=seed)
    xs, ths, acts, total, steps, terminated, truncated, first = [], [], [], 0.0, 0, False, False, None
    while not (terminated or truncated):
        o = np.asarray(obs, dtype=np.float32)
        if keep_path:
            xs.append(float(o[0])); ths.append(float(o[2]))
        if first is None:
            with torch.no_grad():
                first = torch.softmax(agent.model(torch.as_tensor(o[None]))[0], -1)[0].tolist()
        action, _, _ = agent.act(o, deterministic=greedy)
        a = int(np.asarray(action).reshape(-1)[0]); acts.append(a)
        obs, reward, terminated, truncated, _ = env.step(a)
        total += float(reward); steps += 1
    if keep_path:
        o = np.asarray(obs, dtype=np.float32); xs.append(float(o[0])); ths.append(float(o[2]))
    return {'seed': seed, 'return': total, 'steps': steps, 'fell': bool(terminated), 'start_probs': [r6(p) for p in first],
            'x': xs if keep_path else None, 'theta': ths if keep_path else None, 'actions': acts if keep_path else None}


def eval_job(args):
    path, seeds, greedy, keep = args
    return [_episode(path, s, greedy, s in keep) for s in seeds]


def summarize(eps):
    r = [e['return'] for e in eps]
    return {'mean_return': r6(np.mean(r)), 'std_return': r6(np.std(r)), 'min': r6(min(r)), 'full_500': int(sum(e['return'] >= 500 for e in eps)), 'episodes': len(eps)}


def flight(e):
    k = list(range(0, len(e['x']), 2))
    if k[-1] != len(e['x']) - 1:
        k.append(len(e['x']) - 1)
    return {'seed': e['seed'], 'steps': e['steps'], 'fell': e['fell'], 'return': e['return'], 'start_probs': e['start_probs'], 'stride': 2,
            'x': b64(np.round(np.array(e['x'])[k] * SCALE), '<i2'), 'theta': b64(np.round(np.array(e['theta'])[k] * SCALE), '<i2'),
            'actions': b64(np.array(e['actions'], dtype=np.uint8), 'u1')}


def featured(full, u, rows):
    z = np.load(full / 'log' / f'update_{u:03d}.npz')
    row = rows[u - 1]
    L, eps = int(row['rollout_length']), 0.2
    epochs, steps = row['epochs'], row['minibatches']
    mb = (L + 63) // 64
    ratio = z['ratio_after']                     # (steps, L)
    adv = z['adv'].astype(np.float64)
    adv_batch = (adv - adv.mean()) / (adv.std() + 1e-8)
    # Which samples the clip switched off, per epoch, from the recorded minibatch order and masks.
    active = np.zeros((epochs, L), dtype=bool)
    adv_mb = np.zeros((epochs, L), dtype=np.float32)
    ratio_before = np.zeros((epochs, L), dtype=np.float32)
    offset = 0
    for e in range(epochs):
        perm = z['perms'][e]
        for k in range(mb):
            idx = perm[k * 64:(k + 1) * 64]
            n = len(idx)
            active[e, idx] = z['clip_active'][offset:offset + n]
            adv_mb[e, idx] = z['adv_norm'][offset:offset + n]
            ratio_before[e, idx] = z['mb_ratio_before'][offset:offset + n]
            offset += n
    assert offset == len(z['clip_active'])
    sizes = [len(z['perms'][e][k * 64:(k + 1) * 64]) for e in range(epochs) for k in range(mb)]
    bounds = np.cumsum([0] + sizes)
    clip_step = [r6(z['clip_active'][bounds[i]:bounds[i + 1]].mean()) for i in range(len(sizes))]
    rng = np.random.default_rng(u)
    drawn = np.sort(rng.choice(L, size=min(DRAWN, L), replace=False))
    frames = list(range(1, steps, 2)) + ([steps] if steps % 2 == 0 else [])     # every second step, ending on the last
    frames = sorted(set(frames + [e * mb for e in range(1, epochs + 1)]))
    traj = np.ones((len(frames) + 1, len(drawn)))
    for j, s in enumerate(frames):
        traj[j + 1] = ratio[s - 1, drawn]
    final = ratio[-1]
    outside = np.abs(final - 1) > eps
    ever = active.any(0)
    rewards, dones, terms, values, nv = z['rewards'], z['dones'], z['terms'], z['values'], z['next_values']
    ends = [int(t) for t in np.flatnonzero(dones)]
    first_end = ends[0] if ends else None
    worked = None
    if first_end is not None and first_end >= 1:
        t = first_end
        worked = {'t': t, 'terminated': bool(terms[t]), 'reward': r6(rewards[t]), 'value': r6(values[t]), 'next_value': r6(nv[t]), 'adv': r6(adv[t]),
                  'prev': {'t': t - 1, 'reward': r6(rewards[t - 1]), 'value': r6(values[t - 1]), 'next_value': r6(nv[t - 1]), 'adv': r6(adv[t - 1]),
                           'delta': r6(rewards[t - 1] + 0.99 * nv[t - 1] * (1 - terms[t - 1]) - values[t - 1])}}
    # Example samples: one held at the upper edge, one at the lower edge, and the one that ended farthest outside.
    def pick(mask, key):
        idx = np.flatnonzero(mask)
        return int(idx[np.argmax(key[idx])]) if len(idx) else None
    up = pick(ever & (adv_batch > 0) & (np.abs(final - 1.2) < 0.03), -np.abs(final - 1.2))
    down = pick(ever & (adv_batch < 0) & (np.abs(final - 0.8) < 0.03), -np.abs(final - 0.8))
    far = int(np.argmax(np.abs(np.log(final))))
    def sample(i):
        if i is None:
            return None
        return {'i': i, 'adv_raw': r6(adv[i]), 'adv_batch': r6(adv_batch[i]), 'adv_minibatch': [r6(v) for v in adv_mb[:, i]], 'action': int(z['actions'][i]),
                'p_old': [r6(p) for p in z['old_probs'][i]], 'p_new': [r6(p) for p in z['new_probs'][i]], 'ratio_final': r6(final[i]),
                'ratio_by_epoch_start': [r6(v) for v in ratio_before[:, i]], 'clip_off_by_epoch': [bool(v) for v in active[:, i]],
                'path': [r6(ratio[s, i]) for s in range(0, steps, max(1, steps // 64))] + [r6(final[i])], 'drawn': bool(i in set(drawn.tolist()))}
    old_p, new_p = z['old_probs'].astype(np.float64), z['new_probs'].astype(np.float64)
    kl_state = (old_p * (np.log(old_p) - np.log(new_p))).sum(1)
    obs = z['obs']
    return {
        'update': u, 'global_step': int(row['global_step']), 'rollout_length': L, 'epochs': epochs, 'minibatch_size': 64, 'minibatches_per_epoch': mb,
        'steps': steps, 'clip': eps, 'gamma': 0.99, 'lambda': 0.95, 'window_return': row['window_return'], 'episodes_ended': row['episodes_ended'],
        'episode_returns': row['episode_returns'],
        'scene': {'x': b64(np.round(obs[:, 0] * SCALE), '<i2'), 'theta': b64(np.round(obs[:, 2] * SCALE), '<i2'), 'actions': b64(z['actions'].astype(np.uint8), 'u1'),
                  'ends': ends, 'terminated': [bool(terms[t]) for t in ends]},
        'adv_batch': b64(np.round(adv_batch[drawn] * 1000), '<i2'), 'drawn': len(drawn),
        'frames': [0] + frames, 'ratio': b64(np.round((traj - 1) * 10000).clip(-32767, 32767), '<i2'),
        'clip_off': b64(np.packbits(active[:, drawn], axis=1, bitorder='little'), 'u1'),
        'kl_after_step': [r6(v) for v in z['kl_after']], 'clip_frac_step': clip_step, 'grad_norm_step': [r6(v) for v in z['grad_norm']],
        'vclip_frac_step': [r6(v) for v in z['vclip_frac']],
        'stats': {'kl_final': r6(row['kl_final']), 'kl_max': r6(row['kl_max']), 'kl_by_epoch': [r6(v) for v in row['kl_by_epoch']],
                  'clip_frac_by_epoch': [r6(v) for v in row['clip_frac_by_epoch']], 'vclip_frac_by_epoch': [r6(v) for v in row['vclip_frac_by_epoch']],
                  'outside_final': r6(outside.mean()), 'outside_count': int(outside.sum()), 'ever_clipped': int(ever.sum()), 'ever_clipped_and_outside': int((ever & outside).sum()),
                  'never_clipped_and_outside': int((~ever & outside).sum()), 'ratio_min': r6(final.min()), 'ratio_max': r6(final.max()),
                  'grad_clipped_frac': r6(row['grad_norm_clipped_frac']), 'kl_state_median': r6(np.median(kl_state)), 'kl_state_max': r6(kl_state.max()),
                  'adv_raw_mean': r6(adv.mean()), 'adv_raw_std': r6(adv.std()), 'flips': int((old_p.argmax(1) != new_p.argmax(1)).sum()),
                  'value_mean': r6(values.mean()), 'target_mean': r6(z['returns'].mean()), 'target_max': r6(z['returns'].max())},
        'worked': worked, 'examples': {'held_up': sample(up), 'held_down': sample(down), 'farthest': sample(far)},
    }


def run_scalars(rows):
    keys = ('global_step', 'window_return', 'kl_final', 'kl_max', 'outside_band_final', 'grad_norm_clipped_frac', 'entropy', 'episodes_ended')
    out = {k: [r6(r[k]) if isinstance(r[k], float) else r[k] for r in rows] for k in keys}
    out['clip_frac'] = [r6(np.mean(r['clip_frac_by_epoch'])) for r in rows]
    out['vclip_last_epoch'] = [r6(r['vclip_frac_by_epoch'][-1]) for r in rows]
    out['kl_by_epoch'] = [[r6(v) for v in r['kl_by_epoch']] for r in rows]
    return out


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo', required=True)
    p.add_argument('--full', type=pathlib.Path, required=True)
    p.add_argument('--sweep', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--workers', type=int, default=24)
    a = p.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    rows = [json.loads(l) for l in open(a.full / 'log' / 'updates.jsonl')]
    episodes = json.load(open(a.full / 'log' / 'episodes.json'))
    n = len(rows)
    snaps = [str(a.full / 'snapshots' / f'update_{k:03d}.pt') for k in range(n + 1)]
    flights_for = set(range(0, n + 1, 2)) | {n}
    jobs = [(s, TEST_SEEDS, g, set(FLIGHT_SEEDS) if k in flights_for else set()) for k, s in enumerate(snaps) for g in (False, True)]
    best = str(a.full / 'checkpoints' / 'best.pt')
    final = str(a.full / 'checkpoints' / f'checkpoint_{rows[-1]["global_step"]}.pt')
    held = [(path, list(range(base, base + 100)), g, set()) for path in (best, final) for base in HELD_OUT for g in (False, True)]
    runs = sorted(d for d in a.sweep.iterdir() if d.is_dir()) + [a.full]
    sweep_jobs = []
    for d in runs:
        r = [json.loads(l) for l in open(d / 'log' / 'updates.jsonl')]
        sweep_jobs.append((str(d / 'snapshots' / f'update_{len(r):03d}.pt'), list(range(HELD_OUT[0], HELD_OUT[0] + 100)), False, {HELD_OUT[0]}))
        sweep_jobs.append((str(d / 'snapshots' / f'update_{len(r):03d}.pt'), list(range(HELD_OUT[0], HELD_OUT[0] + 100)), True, {HELD_OUT[0]}))
    with ProcessPoolExecutor(a.workers, initializer=_init, initargs=(a.repo,)) as ex:
        results = list(ex.map(eval_job, jobs + held + sweep_jobs, chunksize=1))
    snap_res, held_res, sweep_res = results[:len(jobs)], results[len(jobs):len(jobs) + len(held)], results[len(jobs) + len(held):]
    snapshots = []
    for k in range(n + 1):
        item = {'update': k, 'global_step': 0 if k == 0 else rows[k - 1]['global_step']}
        for j, mode in enumerate(('sampled', 'greedy')):
            eps = snap_res[2 * k + j]
            item[mode] = summarize(eps)
            if k in flights_for:
                item[mode]['flights'] = [flight(e) for e in eps if e['seed'] in FLIGHT_SEEDS]
        item['start_probs'] = snap_res[2 * k][0]['start_probs']
        snapshots.append(item)
    timeline = {'schema': 1, 'scale': SCALE, 'test_seeds': [TEST_SEEDS[0], TEST_SEEDS[-1]], 'flight_seeds': FLIGHT_SEEDS, 'updates': n,
                'episodes': {'count': len(episodes), 'first_500_episode': next((i + 1 for i, e in enumerate(episodes) if e >= 500), None),
                             'lengths_b64': b64(np.array(episodes, dtype=np.uint16), '<u2')},
                'timeline': run_scalars(rows), 'snapshots': snapshots}
    labels = ['sampled', 'greedy']
    held_out = {}
    for i, (path, seeds, g, _) in enumerate(held):
        key = ('best' if path == best else 'final') + f'_{seeds[0]}_' + ('greedy' if g else 'sampled')
        held_out[key] = summarize(held_res[i])
    timeline['held_out'] = held_out
    sweep = {'schema': 1, 'held_out_seeds': [HELD_OUT[0], HELD_OUT[0] + 99], 'runs': {}}
    for i, d in enumerate(runs):
        r = [json.loads(l) for l in open(d / 'log' / 'updates.jsonl')]
        cfg = json.load(open(d / 'result.json'))
        name = d.name if d != a.full else 'clip0.2_e4_s42'
        clip, ep, seed = name.split('_')
        sweep['runs'][name] = {'clip': None if clip == 'clipoff' else float(clip[4:]), 'epochs': int(ep[1:]), 'seed': int(seed[1:]),
                               'seconds': cfg.get('seconds'), **run_scalars(r),
                               'final_sampled': summarize(sweep_res[2 * i]), 'final_greedy': summarize(sweep_res[2 * i + 1]),
                               'flight_sampled': flight(sweep_res[2 * i][0]), 'flight_greedy': flight(sweep_res[2 * i + 1][0])}
    update_steps = {'schema': 1, 'scale': SCALE, 'featured': list(FEATURED), 'updates': [featured(a.full, u, rows) for u in FEATURED]}
    for name, obj in (('ppo-update-steps.json', update_steps), ('ppo-timeline.json', timeline), ('ppo-sweep.json', sweep)):
        (a.out / name).write_text(json.dumps(obj, separators=(',', ':')))
    summary = {f: (a.out / f).stat().st_size for f in ('ppo-update-steps.json', 'ppo-timeline.json', 'ppo-sweep.json')}
    summary['held_out'] = held_out
    summary['sweep_final'] = {k: (v['final_sampled']['mean_return'], v['final_greedy']['mean_return']) for k, v in sweep['runs'].items()}
    (a.out / 'export-summary.json').write_text(json.dumps(summary, indent=1))
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    main()
