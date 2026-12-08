#!/usr/bin/env python3
"""Export the data the TRPO post's figures load, from the recorded runs.

Inputs (all produced by trpo_recorder.py): the fully recorded run (--full), the light sweep runs
(--sweep, folders named kl<delta>_s<seed>), and the repository copy (--repo). Outputs in --out:
  trpo-update-steps.json  three featured updates, phase by phase, with real numbers
  trpo-timeline.json      all updates: KL, predictions, probes, flips, training window returns, and
                          sampled and greedy flights of every per-update snapshot on fixed test starts
  trpo-sweep.json         the trust-region size sweep (3 deltas x 3 seeds)
  export-summary.json     every number the article quotes, for the data tests

Usage: export_figure_data.py --repo <RL-from-zero copy> --full <run dir> --sweep <dir> --out <dir> [--workers 24]
"""
import argparse
import base64
import json
import math
import pathlib
import statistics
import sys
from concurrent.futures import ProcessPoolExecutor

import numpy as np

TEST_SEEDS = list(range(70000, 70020))      # fixed test starts for the training explorer
FLIGHT_SEEDS = TEST_SEEDS[:5]               # starts whose full flights are stored
HELD_OUT = 380000                           # 100 held-out episodes for the sweep's final policies
ACTIONS = ['torque \u22121', 'no torque', 'torque +1']


def b64(array, dtype):
    return base64.b64encode(np.ascontiguousarray(array, dtype=dtype).tobytes()).decode()


def r6(x):
    return float(f'{float(x):.6g}')


def window_returns(episodes, update_steps):
    """The 10-episode training average at the end of each update, as main.py logs it."""
    ends = sorted(episodes, key=lambda e: e['end_global_step'])
    out, k = [], 0
    for step in update_steps:
        while k < len(ends) and ends[k]['end_global_step'] <= step:
            k += 1
        last = [e['return'] for e in ends[max(0, k - 10):k]]
        out.append(r6(statistics.fmean(last)) if last else None)
    return out


# ---------- snapshot evaluation (worker) ----------
_W = {}


def _init(repo):
    sys.path.insert(0, repo)
    import gymnasium as gym
    import torch
    from TRPO.trpo.agent import TRPOAgent
    from TRPO.trpo.config import Config
    cfg = Config.from_yaml(str(pathlib.Path(repo) / 'TRPO/configs/acrobot.yaml'))
    env = gym.make(cfg.env_id)
    agent = TRPOAgent(obs_space=env.observation_space, act_space=env.action_space, hidden_sizes=cfg.hidden_sizes, activation=cfg.activation,
                      max_kl=cfg.max_kl, cg_iters=cfg.cg_iters, cg_damping=cfg.cg_damping, line_search_coef=cfg.line_search_coef,
                      line_search_steps=cfg.line_search_steps, vf_lr=cfg.vf_lr, vf_iters=cfg.vf_iters, entropy_coef=cfg.entropy_coef,
                      normalize_advantages=cfg.normalize_advantages, device='cpu')
    _W.update(env=env, agent=agent, torch=torch, np=np)


def _episode(seed, greedy, keep_path):
    env, agent, torch = _W['env'], _W['agent'], _W['torch']
    torch.manual_seed(seed)
    obs, _ = env.reset(seed=seed)
    path, acts, total, steps, terminated, truncated = [], [], 0.0, 0, False, False
    first_probs = None
    while not (terminated or truncated):
        o = np.asarray(obs, dtype=np.float32)
        if keep_path:
            path.append((math.atan2(o[1], o[0]), math.atan2(o[3], o[2])))
        if first_probs is None:
            with torch.no_grad():
                first_probs = torch.softmax(agent.policy(torch.as_tensor(o[None])), -1)[0].tolist()
        action, _, _ = agent.act(o, deterministic=greedy)
        a = int(action[0]); acts.append(a)
        obs, reward, terminated, truncated, _ = env.step(a)
        total += float(reward); steps += 1
    if keep_path:
        o = np.asarray(obs, dtype=np.float32); path.append((math.atan2(o[1], o[0]), math.atan2(o[3], o[2])))
    return {'seed': seed, 'return': total, 'steps': steps, 'goal': bool(terminated), 'start_probs': [r6(x) for x in first_probs],
            'path': path if keep_path else None, 'actions': acts if keep_path else None}


def eval_snapshot(args):
    path, seeds, flight_seeds = args
    torch = _W['torch']
    data = torch.load(path, map_location='cpu')
    _W['agent'].policy.load_state_dict(data['policy_state_dict'])
    out = {'path': path, 'update': int(data['update']), 'global_step': int(data['global_step'])}
    for mode in ('sampled', 'greedy'):
        eps = [_episode(s, mode == 'greedy', s in flight_seeds) for s in seeds]
        out[mode] = eps
    return out


def summarize(eps):
    rets = [e['return'] for e in eps]
    return {'mean_return': r6(statistics.fmean(rets)), 'std_return': r6(statistics.pstdev(rets)), 'goals': sum(e['goal'] for e in eps), 'episodes': len(eps)}


def bootstrap_values(full, u, finals):
    """V(s') of final observations, from the value network the rollout used (the snapshot before update u)."""
    import torch
    from TRPO.trpo.networks import ValueNetwork
    snap = torch.load(full / 'snapshots' / f'update_{u - 1:03d}.pt', map_location='cpu')
    net = ValueNetwork(obs_dim=6, hidden_sizes=[64, 64], activation='tanh')
    net.load_state_dict(snap['value_state_dict'])
    with torch.no_grad():
        return net(torch.as_tensor(np.asarray(finals, dtype=np.float32))).numpy()


def featured_update(full, u, row):
    d = np.load(full / 'log' / f'update_{u:03d}.npz')
    T, N = d['rewards'].shape
    env = 0
    idx = np.arange(T) * N + env          # main.py flattens (T, N) in C order
    obs = d['obs'][:, env]
    th1, th2 = np.arctan2(obs[:, 1], obs[:, 0]), np.arctan2(obs[:, 3], obs[:, 2])
    fo = d['final_obs'][:, env]
    ends = []
    for t in range(T):
        if d['terminated'][t, env] or d['truncated'][t, env]:
            f = fo[t]
            ends.append({'t': int(t), 'kind': 'goal' if d['terminated'][t, env] else 'time limit',
                         'final': [r6(math.atan2(f[1], f[0])), r6(math.atan2(f[3], f[2]))] if not np.isnan(f).any() else None})
    gamma, lam = 0.99, 0.95
    adv_env, val_env, rew_env = d['adv_raw'][idx], d['values_old'][idx], d['rewards'][:, env]
    limits = [e for e in ends if e['kind'] == 'time limit']
    if limits:
        direct = bootstrap_values(full, u, [fo[e['t']] for e in limits])
        for e, v in zip(limits, direct):
            implied = (adv_env[e['t']] - rew_env[e['t']] + val_env[e['t']]) / gamma
            assert abs(implied - v) < 1e-3 * max(1.0, abs(v)), (u, e['t'], implied, v)
            e['bootstrap_value'] = r6(v); e['bootstrap_value_implied'] = r6(implied)
    p_old, p_new, kl = d['p_old'], d['p_new'], d['kl_states']
    # Worked examples: the median-KL state and the largest-KL state of the whole batch.
    order = np.argsort(kl)
    median_i, max_i = int(order[len(order) // 2]), int(order[-1])
    def state(i):
        o = d['batch_obs'][i]
        return {'index': i, 'env': int(i % N), 't': int(i // N), 'theta': [r6(math.atan2(o[1], o[0])), r6(math.atan2(o[3], o[2]))],
                'vel': [r6(o[4]), r6(o[5])], 'p_old': [r6(x) for x in p_old[i]], 'p_new': [r6(x) for x in p_new[i]], 'kl': r6(kl[i]),
                'action': int(d['actions'].reshape(-1)[i]), 'adv_norm': r6(d['adv_norm'][i])}
    flips = (p_old.argmax(1) != p_new.argmax(1))
    hist_edges = np.logspace(-6, 0, 25)
    kl_hist = np.histogram(np.clip(kl.astype(np.float64), hist_edges[0], hist_edges[-1]), bins=hist_edges)[0]
    assert int(kl_hist.sum()) == int(T * N), (u, int(kl_hist.sum()))
    dp = (p_new - p_old)
    return {
        'update': u, 'global_step': row['global_step'], 'T': int(T), 'N': int(N), 'env': env, 'gamma': gamma, 'lambda': lam,
        'theta1': b64(np.round(th1 * 10000), '<i2'), 'theta2': b64(np.round(th2 * 10000), '<i2'),
        'actions': b64(d['actions'][:, env], '<u1'), 'rewards': b64(d['rewards'][:, env], '<f4'),
        'values': b64(d['values_old'][idx], '<f4'), 'returns': b64(d['returns'][idx], '<f4'),
        'adv_raw': b64(d['adv_raw'][idx], '<f4'), 'adv_norm': b64(d['adv_norm'][idx], '<f4'),
        'p_old': b64(p_old[idx], '<f4'), 'p_new': b64(p_new[idx], '<f4'), 'kl_env': b64(kl[idx], '<f4'),
        'ends': ends,
        'batch': {'states': int(T * N), 'episodes_ended': int((d['terminated'] | d['truncated']).sum()),
                  'goals': int(d['terminated'].sum()), 'time_limits': int(d['truncated'].sum()),
                  'adv_raw_mean': r6(d['adv_raw'].mean()), 'adv_raw_std': r6(d['adv_raw'].std(ddof=1)),
                  'flips': int(flips.sum()), 'kl_hist': kl_hist.tolist(), 'kl_hist_edges': [r6(x) for x in hist_edges],
                  'kl_quantiles': row['kl_state_quantiles'], 'max_prob_change': r6(np.abs(dp).max()),
                  'mean_prob_change_by_action': [r6(x) for x in dp.mean(0)]},
        'examples': {'median': state(median_i), 'max': state(max_i)},
        'scalars': {k: row[k] for k in ('kl', 'pred_kl_damped', 'pred_kl_undamped', 'grad_norm', 'full_step_norm', 'step_scale', 'shs_damped', 'sts',
                                         'damping', 'max_kl', 'cos_grad_step', 'loss_before', 'loss_after', 'improvement', 'pred_improvement',
                                         'entropy_before', 'entropy_after', 'line_search_steps', 'value_loss')},
        'cg_residuals': row['cg_residuals'], 'line_search': row['line_search'],
        'probe_natural': row['probe_natural'], 'probe_gradient': row['probe_gradient'],
    }


def main():
    sys.path.insert(0, next(a for a in sys.argv if a.startswith('/') and (pathlib.Path(a) / 'TRPO').exists()) if any(a.startswith('/') and (pathlib.Path(a) / 'TRPO').exists() for a in sys.argv) else '.')
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo', required=True)
    p.add_argument('--full', type=pathlib.Path, required=True)
    p.add_argument('--sweep', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--workers', type=int, default=24)
    p.add_argument('--featured', default='1,24,48')
    a = p.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    rows = [json.loads(l) for l in open(a.full / 'log/updates.jsonl')]
    episodes = json.load(open(a.full / 'log/episodes.json'))
    update_steps = [r['global_step'] for r in rows]
    windows = window_returns(episodes, update_steps)

    snaps = sorted((a.full / 'snapshots').glob('update_*.pt'))
    sweep_dirs = sorted(d for d in a.sweep.iterdir() if d.is_dir() and d.name.startswith('kl'))
    jobs = [(str(s), TEST_SEEDS, FLIGHT_SEEDS) for s in snaps]
    final_jobs = [(str(d / 'snapshots' / 'update_048.pt'), list(range(HELD_OUT, HELD_OUT + 100)), []) for d in sweep_dirs]
    final_jobs.append((str(a.full / 'snapshots' / 'update_048.pt'), list(range(HELD_OUT, HELD_OUT + 100)), []))
    with ProcessPoolExecutor(a.workers, initializer=_init, initargs=(a.repo,)) as pool:
        evals = list(pool.map(eval_snapshot, jobs))
        finals = list(pool.map(eval_snapshot, final_jobs))
    evals.sort(key=lambda e: e['update'])

    # ---------- training timeline ----------
    timeline = {
        'updates': [r['update'] for r in rows], 'global_step': update_steps, 'window_return': windows,
        'kl': [r6(r['kl']) for r in rows], 'pred_kl_undamped': [r6(r['pred_kl_undamped']) for r in rows],
        'line_search_steps': [r['line_search_steps'] for r in rows], 'improvement': [r6(r['improvement']) for r in rows],
        'gradient_same_pred_kl': [r6(r['probe_gradient']['pred_kl']['kl']) for r in rows],
        'gradient_same_pred_kl_improvement': [r6(r['probe_gradient']['pred_kl']['improvement']) for r in rows],
        'gradient_equal_norm_kl': [r6(r['probe_gradient']['equal_norm']['kl']) for r in rows],
        'flips': [r['argmax_flips'] for r in rows], 'near_ties': [r['near_ties_old'] for r in rows],
        'entropy': [r6(r['entropy_after']) for r in rows], 'kl_max_state': [r6(r['kl_state_quantiles'][3]) for r in rows],
        'value_loss': [r6(r['value_loss']) for r in rows],
    }
    snapshots_out = []
    for e in evals:
        item = {'update': e['update'], 'global_step': e['global_step']}
        for mode in ('sampled', 'greedy'):
            item[mode] = summarize(e[mode]) | {'returns': [e2['return'] for e2 in e[mode]], 'goal': [e2['goal'] for e2 in e[mode]]}
            item[mode]['flights'] = [{'seed': f['seed'], 'steps': f['steps'], 'goal': f['goal'], 'return': f['return'], 'start_probs': f['start_probs'],
                                      'theta1': b64(np.round(np.array([q[0] for q in f['path']]) * 10000), '<i2'),
                                      'theta2': b64(np.round(np.array([q[1] for q in f['path']]) * 10000), '<i2'),
                                      'actions': b64(np.array(f['actions']), '<u1')} for f in e[mode] if f['path'] is not None]
        item['start_probs'] = e['greedy'][0]['start_probs']
        snapshots_out.append(item)
    training = {'schema': 1, 'test_seeds': TEST_SEEDS, 'flight_seeds': FLIGHT_SEEDS, 'scale': 10000, 'actions': ACTIONS,
                'timeline': timeline, 'snapshots': snapshots_out,
                'episodes': {'total': len(episodes), 'goals': sum(e['terminated'] for e in episodes), 'time_limits': sum(e['truncated'] for e in episodes),
                             'first_goal_step': next(e['end_global_step'] for e in sorted(episodes, key=lambda e: e['end_global_step']) if e['terminated'])}}
    (a.out / 'trpo-timeline.json').write_text(json.dumps(training, separators=(',', ':')))

    # ---------- featured updates ----------
    featured = [featured_update(a.full, int(u), rows[int(u) - 1]) for u in a.featured.split(',')]
    (a.out / 'trpo-update-steps.json').write_text(json.dumps({'schema': 1, 'actions': ACTIONS, 'scale': 10000, 'updates': featured}, separators=(',', ':')))

    # ---------- sweep ----------
    runs = {}
    for d, fin in zip(sweep_dirs + [a.full], finals):
        name = d.name if d != a.full else 'kl0.01_s0'
        delta, seed = name[2:].split('_s')
        rr = [json.loads(l) for l in open(d / 'log/updates.jsonl')]
        ep = json.load(open(d / 'log/episodes.json'))
        runs[name] = {'max_kl': float(delta), 'seed': int(seed), 'global_step': [r['global_step'] for r in rr],
                      'window_return': window_returns(ep, [r['global_step'] for r in rr]), 'kl': [r6(r['kl']) for r in rr],
                      'line_search_steps': [r['line_search_steps'] for r in rr], 'success': [r['success'] for r in rr],
                      'final_sampled': summarize(fin['sampled']), 'final_greedy': summarize(fin['greedy'])}
    sweep = {'schema': 1, 'deltas': sorted({r['max_kl'] for r in runs.values()}), 'seeds': sorted({r['seed'] for r in runs.values()}),
             'held_out_seeds': [HELD_OUT, HELD_OUT + 99], 'runs': runs}
    (a.out / 'trpo-sweep.json').write_text(json.dumps(sweep, separators=(',', ':')))

    # ---------- summary of quoted numbers ----------
    def sweep_stat(delta, key, field='mean_return'):
        vals = [r[key][field] for r in runs.values() if r['max_kl'] == delta]
        return {'values': vals, 'mean': r6(statistics.fmean(vals))}
    summary = {
        'updates': len(rows), 'steps': update_steps[-1], 'episodes': training['episodes'],
        'kl': {'min': min(timeline['kl']), 'max': max(timeline['kl']), 'median': r6(statistics.median(timeline['kl']))},
        'line_search_full_step_accepted': sum(1 for r in rows if r['line_search_steps'] == 1 and r['success']),
        'natural_beats_gradient': sum(r['probe_natural'][3]['improvement'] > r['probe_gradient']['pred_kl']['improvement'] for r in rows),
        'snap_sampled_mean': [s['sampled']['mean_return'] for s in snapshots_out], 'snap_greedy_mean': [s['greedy']['mean_return'] for s in snapshots_out],
        'snap_greedy_goals': [s['greedy']['goals'] for s in snapshots_out], 'snap_sampled_goals': [s['sampled']['goals'] for s in snapshots_out],
        'sweep': {str(dl): {'final_sampled': sweep_stat(dl, 'final_sampled'), 'final_greedy': sweep_stat(dl, 'final_greedy'),
                            'backtracked_updates': [sum(1 for s in r['line_search_steps'] if s > 1) for r in runs.values() if r['max_kl'] == dl],
                            'failed_updates': [sum(1 for s in r['success'] if not s) for r in runs.values() if r['max_kl'] == dl]} for dl in sweep['deltas']},
    }
    (a.out / 'export-summary.json').write_text(json.dumps(summary, indent=1))
    for f in ('trpo-update-steps.json', 'trpo-timeline.json', 'trpo-sweep.json'):
        print(f, (a.out / f).stat().st_size, 'bytes')
    print(json.dumps({k: summary[k] for k in ('kl', 'line_search_full_step_accepted', 'natural_beats_gradient')}))
    print('sampled by update', summary['snap_sampled_mean'][::6]); print('greedy by update', summary['snap_greedy_mean'][::6])
    print(json.dumps(summary['sweep'], indent=None))


if __name__ == '__main__':
    main()
