#!/usr/bin/env python3
"""Fly every saved policy of every PPO sweep run (and the fully recorded run) from 10 fixed test starts,
sampled and greedy, keeping the full flight from the first start. Used for the LinkedIn video, which shows
two runs learning side by side.

Usage: evaluate_sweep_snapshots.py <scratch root with repo/, rec/full_clip0.2_e4_s42/ and sweep/> <out json>
"""
import json
import pathlib
import sys
from concurrent.futures import ProcessPoolExecutor

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import export_figure_data as X  # noqa: E402


def main():
    S, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    runs = {'clip0.2_e4_s42': S / 'rec/full_clip0.2_e4_s42'}
    runs.update({d.name: d for d in sorted((S / 'sweep').iterdir()) if d.is_dir()})
    starts = X.TEST_SEEDS[:10]
    jobs, keys = [], []
    for name, d in runs.items():
        n = len(list((d / 'snapshots').glob('update_*.pt')))
        for k in range(n):
            for greedy in (False, True):
                jobs.append((str(d / 'snapshots' / f'update_{k:03d}.pt'), starts, greedy, {starts[0]}))
                keys.append((name, k, 'greedy' if greedy else 'sampled'))
    with ProcessPoolExecutor(48, initializer=X._init, initargs=(str(S / 'repo'),)) as ex:
        results = list(ex.map(X.eval_job, jobs, chunksize=2))
    data = {}
    for (name, k, mode), eps in zip(keys, results):
        data.setdefault(name, {}).setdefault(mode, []).append({
            'update': k, 'returns': [e['return'] for e in eps], 'mean': sum(e['return'] for e in eps) / len(eps),
            'flight': X.flight(eps[0])})
    out.write_text(json.dumps({'starts': starts, 'runs': data}, separators=(',', ':')))
    for name in data:
        print(f"{name:16s} greedy every 10: {[round(x['mean']) for x in data[name]['greedy'][::10]]}")


if __name__ == '__main__':
    main()
