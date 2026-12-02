#!/usr/bin/env python3
"""Train A3C on LunarLander with the repository's recipe while recording every update.

Changes to the repository config: checkpoint_dir (scratch), checkpoint_interval 10,000
instead of 50,000 (more saved snapshots; saving does not change learning), run_name.

Usage: record_training_run.py --repo <RL-from-zero copy> --out <dir> --name <a|b|c> [--level full|light] [--smoke]
(with tools/a3c and the RL-from-zero copy on PYTHONPATH)
"""
import argparse
import json
import os
import pathlib
import sys
import time


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--name', required=True)
    p.add_argument('--level', default='full', choices=['full', 'light'])
    p.add_argument('--smoke', action='store_true', help='tiny budget, only to test the recorder')
    a = p.parse_args()
    repo, out = a.repo.resolve(), a.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    os.chdir(repo)
    import yaml
    cfg = yaml.safe_load(open('A3C/configs/lunarlander.yaml'))
    cfg.update({'checkpoint_dir': str(out / 'checkpoints'), 'checkpoint_interval': 10000,
                'run_name': f'a3c-lunarlander-record-{a.name}', 'log_to_file': False})
    if a.smoke:
        cfg.update({'total_steps': 4000, 'checkpoint_interval': 2000, 'log_interval': 1000})
    config_path = out / 'config.yaml'
    config_path.write_text(yaml.safe_dump(cfg, sort_keys=False))
    os.environ['A3C_RECORD_DIR'] = str(out / 'log')
    os.environ['A3C_RECORD_LEVEL'] = a.level
    import A3C.main as main_module
    import a3c_recorder
    main_module.worker_process = a3c_recorder.recording_worker
    started = time.time()
    result = main_module.train(config=str(config_path))
    result['seconds'] = round(time.time() - started, 1)
    result['name'], result['level'] = a.name, a.level
    (out / 'result.json').write_text(json.dumps(result, indent=1))
    print(json.dumps(result))


if __name__ == '__main__':
    main()
