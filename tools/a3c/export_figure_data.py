#!/usr/bin/env python3
"""Export the data the A3C post's figures load, from recorded training runs.

Inputs: three runs of the repository's LunarLander recipe recorded with
a3c_recorder.py (run a in full, runs b and c light), their saved checkpoints, and
the repository's selected checkpoint and GIF. Every number written here comes from
the repository's own code and network; the browser only draws it.

Usage: export_figure_data.py --root <folder with run_a, run_b, run_c, original, repo> --out <dir>
"""
import argparse
import base64
import hashlib
import json
import math
import multiprocessing as mp
import os
import pathlib
import sys
from collections import Counter, defaultdict

import numpy as np

GAMMA = 0.99
EVAL_SEEDS = list(range(70000, 70010))


def b64(array):
    return base64.b64encode(np.ascontiguousarray(array).tobytes()).decode('ascii')


def r6(x):
    return float(f'{float(x):.6g}')


def load_log(directory):
    updates, starts, ends = [], {}, {}
    for path in sorted(pathlib.Path(directory).glob('worker_*.jsonl')):
        for line in open(path):
            rec = json.loads(line)
            kind = rec['kind']
            if kind == 'update':
                updates.append(rec)
            elif kind == 'episode_start':
                starts[(rec['worker'], rec['episode'])] = rec
            elif kind == 'episode_end':
                ends[(rec['worker'], rec['episode'])] = rec
    updates.sort(key=lambda r: r['version_after'])
    return updates, starts, ends


def check_update(u, gamma=GAMMA):
    """The recorded numbers must agree with the formulas in the repository's code."""
    n = len(u['steps'])
    assert n == u['rollout'] == len(u['obs']) == len(u['returns']) == len(u['advantages']) > 0
    rewards, returns = u['rewards'], u['returns']
    term, bound = u['terminations'], u['boundaries']
    nxt = u['bootstrap']
    for t in reversed(range(n)):
        boot = 0.0 if term[t] else nxt
        expected = rewards[t] + gamma * boot
        assert abs(expected - returns[t]) < 2e-5 * max(1, abs(expected)), (t, expected, returns[t])
        nxt = returns[t]
    for t in range(n):
        a = u['steps'][t][5]
        assert abs(math.log(u['probs_local'][t][a]) - u['log_probs'][t]) < 2e-4, (t, u['probs_local'][t][a], u['log_probs'][t])
        assert abs(u['returns'][t] - u['values_local'][t] - u['advantages'][t]) < 2e-5 * max(1, abs(u['returns'][t]))
    adv = np.array(u['advantages'], dtype=np.float64)
    norm = (adv - adv.mean()) / (adv.std() + 1e-8)
    # Stored advantages are rounded to 6 significant digits, so rescaling them agrees to about 1e-4.
    assert np.allclose(norm, u['normalized'], atol=2e-3), (norm[:3], u['normalized'][:3])
    policy_loss = -np.mean(np.array(u['normalized']) * np.array(u['log_probs']))
    assert abs(policy_loss - u['stats']['policy_loss']) < 2e-4 * max(1, abs(policy_loss)), (policy_loss, u['stats']['policy_loss'])
    assert u['probs_before'] and u['probs_after']


def episode_paths(updates):
    """(worker, episode) -> list of step rows in order, from every update's rollout."""
    paths = defaultdict(list)
    for u in sorted(updates, key=lambda r: (r['worker'], r['n'])):
        for row in u['steps']:
            paths[(u['worker'], row[0])].append(row)
    return paths


def featured(updates, starts, ends, paths):
    def ending(u):
        last = u['steps'][-1]
        return ends.get((u['worker'], last[0])) if (last[8] or last[9]) else None

    # Rollouts of at least 12 steps: rescaling advantages within a 2-step rollout always gives -1 and +1.
    long_enough = lambda u: len(u['steps']) >= 12
    picks = [('first-update', 'The first update of the run', lambda u: u['version_after'] == 1)]
    picks.append(('first-crash', 'A rollout that ends in a crash', lambda u: long_enough(u) and (e := ending(u)) is not None and e['crash']))
    picks.append(('first-pad-landing', 'The first landing on the pad', lambda u: (e := ending(u)) is not None and e['on_pad']))
    picks.append(('late-crash', 'A crash later in training', lambda u: u['global_step'] >= 280000 and long_enough(u)
                  and (e := ending(u)) is not None and e['crash'] and not e['out_of_bounds']))
    out = []
    for key, label, test in picks:
        u = next(r for r in updates if test(r))
        check_update(u)
        worker, episode = u['worker'], u['steps'][0][0]
        start, end = starts[(worker, episode)], ends.get((worker, episode))
        path = paths[(worker, episode)]
        first_step = u['steps'][0][1]
        before_rollout = [row for row in path if row[1] < first_step]
        n = len(u['steps'])
        actions = [row[5] for row in u['steps']]
        own = [u['probs_after'][t][actions[t]] - u['probs_before'][t][actions[t]] for t in range(n)]
        others = [u['probs_before'][t][actions[t]] - u['probs_local'][t][actions[t]] for t in range(n)]
        agree = sum(1 for t in range(n) if own[t] * u['normalized'][t] > 0)
        per_action = []
        for k in range(4):
            idx = [t for t in range(n) if actions[t] == k]
            change = [u['probs_after'][t][k] - u['probs_before'][t][k] for t in range(n)]
            per_action.append({'action': k, 'count': len(idx),
                               'mean_normalized': r6(np.mean([u['normalized'][t] for t in idx])) if idx else None,
                               'mean_raw': r6(np.mean([u['advantages'][t] for t in idx])) if idx else None,
                               'mean_prob_before': r6(np.mean([u['probs_before'][t][k] for t in range(n)])),
                               'mean_change': r6(np.mean(change))})
        value_change = r6(np.mean(np.array(u['values_after']) - np.array(u['values_before'])))
        out.append({
            'key': key, 'label': label, 'worker': worker, 'version': u['version_after'],
            'sync_version': u['sync_version'], 'staleness': u['version_before'] - u['sync_version'],
            'global_step': u['global_step'], 'lr': u['lr'], 'entropy_coef': u['entropy_coef'], 'grad_norm': u['grad_norm'],
            'stats': u['stats'], 'episode': episode, 'episode_step_first': first_step,
            'episode_outcome': None if end is None else {k: end[k] for k in ('length', 'native_return', 'landed', 'on_pad', 'crash', 'out_of_bounds', 'terminated', 'truncated')},
            'terrain': start['terrain'], 'helipad': start['helipad'], 'start': start['start'],
            'path_before': [[row[2], row[3], row[4]] for row in before_rollout],
            'steps': [{'x': row[2], 'y': row[3], 'angle': row[4], 'a': row[5], 'r': row[6], 'native': row[7], 'term': row[8], 'trunc': row[9],
                       'legs': [row[10], row[11]]} for row in u['steps']],
            'probs_local': u['probs_local'], 'values_local': u['values_local'], 'probs_before': u['probs_before'],
            'values_before': u['values_before'], 'probs_after': u['probs_after'], 'values_after': u['values_after'],
            'returns': u['returns'], 'advantages': u['advantages'], 'normalized': u['normalized'], 'log_probs': u['log_probs'],
            'entropies': u['entropies'], 'bootstrap': u['bootstrap'], 'terminal': bool(u['terminations'][-1]),
            'own_change': [r6(x) for x in own], 'others_change': [r6(x) for x in others], 'agree': agree, 'obs': u['obs'],
            'per_action': per_action, 'value_change': value_change,
            'value_before_mean': r6(np.mean(u['values_before'])), 'value_after_mean': r6(np.mean(u['values_after'])),
            'return_mean': r6(np.mean(u['returns'])),
        })
    return out


def timeline(updates, ends, run_seconds):
    t0 = min(u['t'] for u in updates)
    worker = np.array([u['worker'] for u in updates], np.uint8)
    stale = np.array([u['version_before'] - u['sync_version'] for u in updates], np.int16)
    step = np.array([u['global_step'] for u in updates], np.int32)
    t_ms = np.array([round((u['t'] - t0) * 1000) for u in updates], np.int32)
    length = np.array([u['rollout'] for u in updates], np.uint8)
    hist = Counter(stale.tolist())
    return {'count': len(updates), 'worker': b64(worker), 'staleness': b64(stale), 'global_step': b64(step), 't_ms': b64(t_ms),
            'rollout': b64(length), 'staleness_hist': {str(k): v for k, v in sorted(hist.items())},
            'staleness_mean': r6(stale.mean()), 'per_worker': {str(w): int((worker == w).sum()) for w in range(4)},
            'seconds': run_seconds}


def worker_snapshot(updates, starts, paths, version):
    """For each worker, its most recent rollout at or before a global version."""
    out = []
    for w in range(4):
        u = max((r for r in updates if r['worker'] == w and r['version_after'] <= version), key=lambda r: r['version_after'])
        episode = u['steps'][0][0]
        start = starts[(w, episode)]
        path = paths[(w, episode)]
        last_step = u['steps'][-1][1]
        out.append({'worker': w, 'version': u['version_after'], 'staleness': u['version_before'] - u['sync_version'],
                    'episode': episode, 'episode_step': last_step, 'terrain': start['terrain'], 'helipad': start['helipad'],
                    'path': [[row[2], row[3], row[4]] for row in path if row[1] <= last_step],
                    'rollout_from': u['steps'][0][1], 'actions': [row[5] for row in u['steps']]})
    return out


def episode_curve(ends, window=100, every=5000, total=500000):
    eps = sorted(ends.values(), key=lambda e: e['global_step'])
    steps = np.array([e['global_step'] for e in eps])
    rets = np.array([e['native_return'] for e in eps])
    curve = []
    for s in range(every, total + 1, every):
        idx = np.flatnonzero(steps <= s)[-window:]
        curve.append(None if len(idx) < 20 else r6(rets[idx].mean()))
    first = eps[:100]
    return {'every': every, 'window': window, 'mean_return': curve, 'episodes': len(eps),
            'first_100': {'mean_return': r6(np.mean([e['native_return'] for e in first])), 'crashes': int(sum(e['crash'] for e in first))},
            'landed': int(sum(e['landed'] for e in eps)), 'on_pad': int(sum(e['on_pad'] for e in eps)), 'crash': int(sum(e['crash'] for e in eps))}


def _evaluate_one(args):
    repo, config_path, checkpoint, seeds, keep_paths = args
    os.chdir(repo)
    sys.path.insert(0, repo)
    import torch
    torch.set_num_threads(1)
    from A3C.utils._common import read_config, make_native_env, load_agent, deterministic_action, native_source_metadata, native_outcome
    config = read_config(config_path)
    env = make_native_env(config)
    model, meta = load_agent(config, env, checkpoint)
    source = native_source_metadata(env)
    episodes = []
    for seed in seeds:
        obs, _ = env.reset(seed=seed)
        base = env.unwrapped
        with torch.inference_mode():
            logits, value = model(torch.as_tensor(obs, dtype=torch.float32))
            start_probs = torch.softmax(logits, -1).reshape(-1).tolist()
        xs, ys, angles, actions = [], [], [], []
        total, terminated, truncated = 0.0, False, False
        pos = base.lander.position
        xs.append(pos.x); ys.append(pos.y); angles.append(base.lander.angle)
        while True:
            action, _ = deterministic_action(model, obs)
            obs, reward, terminated, truncated, _ = env.step(action)
            total += float(reward)
            pos = base.lander.position
            xs.append(pos.x); ys.append(pos.y); angles.append(base.lander.angle); actions.append(action)
            if terminated or truncated:
                break
        outcome = native_outcome(env, obs, terminated, truncated, False, source)
        polys = base.sky_polys
        terrain = [[p[0][0], p[0][1]] for p in polys] + [[polys[-1][1][0], polys[-1][1][1]]]
        item = {'seed': seed, 'return': total, 'steps': len(actions), 'outcome': outcome, 'start_probs': start_probs,
                'start_value': float(value.reshape(-1)[0]), 'terrain': terrain, 'helipad': [base.helipad_x1, base.helipad_x2, base.helipad_y]}
        if keep_paths:
            wrapped = [math.atan2(math.sin(a), math.cos(a)) for a in angles]
            item.update({'x': np.round(np.array(xs) * 1000).clip(-32767, 32767).astype('<i2'),
                         'y': np.round(np.array(ys) * 1000).clip(-32767, 32767).astype('<i2'),
                         'angle': np.round(np.array(wrapped) * 10000).astype('<i2'), 'actions': np.array(actions, np.uint8)})
        episodes.append(item)
    env.close()
    return checkpoint, meta, episodes


def outcome_label(o):
    if o['native_landing']:
        return 'pad' if o['landed_on_pad'] else 'landed'
    if o['timeout']:
        return 'timeout'
    if o['out_of_bounds']:
        return 'flew-off'
    return 'crash'


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--workers', type=int, default=24)
    a = p.parse_args()
    root, out = a.root.resolve(), a.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    repo = str(root / 'repo')
    config = str(root / 'run_a' / 'config.yaml')
    results = {name: json.loads((root / f'run_{name}' / 'result.json').read_text()) for name in 'abc'}

    updates, starts, ends = load_log(root / 'run_a' / 'log')
    assert [u['version_after'] for u in updates] == list(range(1, len(updates) + 1)), 'every global update recorded once'
    paths = episode_paths(updates)
    feats = featured(updates, starts, ends, paths)

    # Greedy evaluation of saved checkpoints.
    def steps_of(name):
        return int(name.split('_')[1].split('.')[0])
    ckpts_a = sorted((root / 'run_a' / 'checkpoints').glob('checkpoint_*.pt'), key=lambda q: steps_of(q.name))
    jobs = [(repo, config, str(q), EVAL_SEEDS, True) for q in ckpts_a]
    jobs.append((repo, config, str(root / 'original' / 'checkpoint_250004.pt'), EVAL_SEEDS, True))
    for name in 'bc':
        for q in sorted((root / f'run_{name}' / 'checkpoints').glob('checkpoint_*.pt'), key=lambda q: steps_of(q.name)):
            if steps_of(q.name) % 50000 < 100 or steps_of(q.name) == 500000:
                jobs.append((repo, config, str(q), EVAL_SEEDS, False))
    ctx = mp.get_context('spawn')
    with ctx.Pool(a.workers) as pool:
        evaluated = pool.map(_evaluate_one, jobs)
    by_path = {c: (m, e) for c, m, e in evaluated}

    terrains = {}
    checkpoints = []
    for q in ckpts_a:
        meta, eps = by_path[str(q)]
        for e in eps:
            terrains.setdefault(e['seed'], {'terrain': [[r6(x), r6(y)] for x, y in e['terrain']], 'helipad': [r6(v) for v in e['helipad']]})
        payload = __import__('torch').load(str(q), map_location='cpu', weights_only=True)
        md = payload.get('metadata', {})
        checkpoints.append({
            'name': q.name, 'step': int(payload['step']), 'optimizer_steps': md.get('optimizer_steps'),
            'sha256': hashlib.sha256(q.read_bytes()).hexdigest(),
            'mean_return': r6(np.mean([e['return'] for e in eps])), 'outcomes': [outcome_label(e['outcome']) for e in eps],
            'episodes': [{'seed': e['seed'], 'return': r6(e['return']), 'steps': e['steps'], 'outcome': outcome_label(e['outcome']),
                          'start_probs': [r6(v) for v in e['start_probs']], 'start_value': r6(e['start_value']),
                          'x': b64(e['x']), 'y': b64(e['y']), 'angle': b64(e['angle']), 'actions': b64(e['actions'])} for e in eps],
        })
    selected_meta, selected_eps = by_path[str(root / 'original' / 'checkpoint_250004.pt')]
    runs_greedy = {}
    for name in 'abc':
        rows = []
        for c, (m, eps) in sorted(by_path.items()):
            if f'/run_{name}/' in c and (name != 'a' or steps_of(pathlib.Path(c).name) % 50000 < 100 or steps_of(pathlib.Path(c).name) == 500000):
                rows.append({'step': steps_of(pathlib.Path(c).name), 'mean_return': r6(np.mean([e['return'] for e in eps])),
                             'pad': sum(outcome_label(e['outcome']) == 'pad' for e in eps)})
        runs_greedy[name] = sorted(rows, key=lambda r: r['step'])

    curves = {}
    for name in 'abc':
        _, _, ends_n = load_log(root / f'run_{name}' / 'log')
        curves[name] = episode_curve(ends_n)

    # How often, within one update, an action moved the way its average rescaled advantage asked.
    agree = total = 0
    for u in updates:
        acts = [row[5] for row in u['steps']]
        for k in range(4):
            idx = [t for t in range(len(acts)) if acts[t] == k]
            if not idx:
                continue
            mean_norm = float(np.mean([u['normalized'][t] for t in idx]))
            if abs(mean_norm) < 1e-9:
                continue
            change = float(np.mean([u['probs_after'][t][k] - u['probs_before'][t][k] for t in range(len(acts))]))
            total += 1
            agree += int(np.sign(change) == np.sign(mean_norm))
    after = [e for e in ends.values() if e['global_step'] >= 170001]
    first_landing = min((e['global_step'] for e in ends.values() if e['landed']), default=None)
    first_pad = min((e['global_step'] for e in ends.values() if e['on_pad']), default=None)
    run_facts = {'direction_agreement': {'agree': agree, 'total': total},
                 'after_170k': {'episodes': len(after), 'crashes': int(sum(e['crash'] for e in after)), 'landed': int(sum(e['landed'] for e in after))},
                 'first_landing_step': first_landing, 'first_pad_landing_step': first_pad}
    mid_version = len(updates) // 2
    update_doc = {'schema': 1, 'gamma': GAMMA, 't_max': 20, 'num_workers': 4, 'value_loss_coef': 0.01, 'reward_scale': 0.01,
                  'actions': ['Do nothing', 'Left engine', 'Main engine', 'Right engine'], 'updates': feats}
    async_doc = {'schema': 1, 'timeline': timeline(updates, ends, results['a']['seconds']),
                 'snapshot_version': mid_version, 'snapshot': worker_snapshot(updates, starts, paths, mid_version),
                 'curves': curves, 'greedy': runs_greedy, 'run_a_facts': run_facts,
                 'staleness_share_3': {name: None for name in 'abc'},
                 'runs': {k: {kk: v.get(kk) for kk in ('optimizer_steps', 'episodes', 'best_avg_return', 'seconds')} for k, v in results.items()}}
    training_doc = {'schema': 1, 'seeds': EVAL_SEEDS, 'terrains': {str(k): v for k, v in terrains.items()},
                    'scales': {'xy': 1000, 'angle': 10000}, 'checkpoints': checkpoints, 'curve': curves['a'],
                    'selected': {'mean_return': r6(np.mean([e['return'] for e in selected_eps])), 'outcomes': [outcome_label(e['outcome']) for e in selected_eps],
                                 'returns': [r6(e['return']) for e in selected_eps]}}
    for name in 'abc':
        ups_n, _, _ = load_log(root / f'run_{name}' / 'log')
        stale = [u['version_before'] - u['sync_version'] for u in ups_n]
        async_doc['staleness_share_3'][name] = {'three': sum(1 for x in stale if x == 3), 'total': len(stale)}
    for name, doc in (('a3c-update-steps.json', update_doc), ('a3c-async.json', async_doc), ('a3c-checkpoints.json', training_doc)):
        (out / name).write_text(json.dumps(doc, separators=(',', ':')))

    best = max(checkpoints, key=lambda c: c['mean_return'])
    summary = {
        'files': {n: (out / n).stat().st_size for n in ('a3c-update-steps.json', 'a3c-async.json', 'a3c-checkpoints.json')},
        'updates': len(updates), 'episodes_a': len(ends),
        'first_landing': min(((e['global_step'], e['worker'], e['episode']) for e in ends.values() if e['landed']), default=None),
        'first_pad_landing': min(((e['global_step'], e['worker'], e['episode']) for e in ends.values() if e['on_pad']), default=None),
        'mean_rollout': r6(500000 / len(updates)), 'staleness_hist': async_doc['timeline']['staleness_hist'],
        'staleness_mean': async_doc['timeline']['staleness_mean'], 'per_worker': async_doc['timeline']['per_worker'],
        'runs': async_doc['runs'], 'curves_final': {k: v['mean_return'][-1] for k, v in curves.items()},
        'curves_best': {k: max(x for x in v['mean_return'] if x is not None) for k, v in curves.items()},
        'curves_totals': {k: {kk: v[kk] for kk in ('episodes', 'landed', 'on_pad', 'crash')} for k, v in curves.items()},
        'greedy_runs': runs_greedy,
        'checkpoints_a': [(c['step'], c['mean_return'], Counter(c['outcomes']).most_common()) for c in checkpoints],
        'best_checkpoint_a': {'step': best['step'], 'mean_return': best['mean_return'], 'outcomes': Counter(best['outcomes']).most_common()},
        'selected_on_eval_seeds': training_doc['selected'],
        'featured': [{k: f[k] for k in ('key', 'worker', 'version', 'staleness', 'global_step', 'lr', 'entropy_coef', 'grad_norm', 'agree', 'terminal', 'bootstrap', 'episode_outcome', 'per_action', 'value_change', 'value_before_mean', 'value_after_mean', 'return_mean')}
                     | {'rollout': len(f['steps']), 'actions': [s['a'] for s in f['steps']], 'native': [s['native'] for s in f['steps']][-3:],
                        'returns_tail': f['returns'][-3:], 'adv_tail': f['advantages'][-3:], 'norm_tail': f['normalized'][-3:],
                        'probs_local_last': f['probs_local'][-1], 'probs_after_last': f['probs_after'][-1], 'own_change_last': f['own_change'][-3:],
                        'stats': f['stats']} for f in feats],
    }
    (out / 'export-summary.json').write_text(json.dumps(summary, indent=1, default=str))
    print(json.dumps(summary, indent=1, default=str)[:12000])


if __name__ == '__main__':
    main()
