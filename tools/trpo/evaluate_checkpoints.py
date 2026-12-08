#!/usr/bin/env python3
"""Evaluate saved TRPO checkpoints on held-out seeds, sampled and greedy.

Usage: evaluate_checkpoints.py --config TRPO/configs/acrobot.yaml --checkpoints <a.pt> [<b.pt> ...]
                    [--episodes 100] [--seed 380000] [--modes sampled,greedy] --out <json>
Run from the repository root with the repository on PYTHONPATH.
"""
import argparse
import json
import statistics

import gymnasium as gym
import numpy as np
import torch

from TRPO.trpo.agent import TRPOAgent
from TRPO.trpo.config import Config
from TRPO.trpo.utils import load_checkpoint


def build(cfg, env):
    return TRPOAgent(
        obs_space=env.observation_space, act_space=env.action_space, hidden_sizes=cfg.hidden_sizes,
        activation=cfg.activation, max_kl=cfg.max_kl, cg_iters=cfg.cg_iters, cg_damping=cfg.cg_damping,
        line_search_coef=cfg.line_search_coef, line_search_steps=cfg.line_search_steps, vf_lr=cfg.vf_lr,
        vf_iters=cfg.vf_iters, entropy_coef=cfg.entropy_coef, normalize_advantages=cfg.normalize_advantages, device='cpu')


def run(cfg, path, mode, episodes, seed):
    env = gym.make(cfg.env_id, **(cfg.env_kwargs or {}))
    agent = build(cfg, env)
    meta = load_checkpoint(path, agent)
    rows = []
    for i in range(episodes):
        torch.manual_seed(seed + i)
        obs, _ = env.reset(seed=seed + i)
        total, steps, terminated, truncated, last_reward = 0.0, 0, False, False, 0.0
        while not (terminated or truncated):
            action, _, _ = agent.act(np.asarray(obs, dtype=np.float32), deterministic=(mode == 'greedy'))
            action = action[0]
            obs, reward, terminated, truncated, _ = env.step(int(action) if agent.discrete else action)
            total += float(reward); steps += 1; last_reward = float(reward)
        rows.append({'seed': seed + i, 'return': total, 'steps': steps, 'terminated': bool(terminated), 'truncated': bool(truncated), 'last_reward': last_reward})
    env.close()
    returns = [r['return'] for r in rows]
    summary = {'checkpoint': path, 'mode': mode, 'episodes': episodes, 'seeds': [seed, seed + episodes - 1],
               'train_step': int(meta.get('step', -1)), 'train_best_avg_return': float(meta.get('best_return', float('nan'))),
               'mean_return': statistics.fmean(returns), 'std_return': statistics.pstdev(returns),
               'min_return': min(returns), 'max_return': max(returns),
               'terminated': sum(r['terminated'] for r in rows), 'truncated': sum(r['truncated'] for r in rows)}
    if cfg.env_id.startswith('Acrobot'):
        summary['goal_reached'] = summary['terminated']
        summary['return_at_least_minus_100'] = sum(x >= -100 for x in returns)
    if cfg.env_id.startswith('BipedalWalker'):
        summary['falls'] = sum(r['terminated'] and r['last_reward'] <= -100 for r in rows)
        summary['finished_course'] = sum(r['terminated'] and r['last_reward'] > -100 for r in rows)
    return summary, rows


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--config', required=True)
    p.add_argument('--checkpoints', nargs='+', required=True)
    p.add_argument('--episodes', type=int, default=100)
    p.add_argument('--seed', type=int, default=380000)
    p.add_argument('--modes', default='sampled,greedy')
    p.add_argument('--out', required=True)
    a = p.parse_args()
    cfg = Config.from_yaml(a.config)
    results = []
    for path in a.checkpoints:
        for mode in a.modes.split(','):
            summary, rows = run(cfg, path, mode, a.episodes, a.seed)
            results.append({'summary': summary, 'episodes': rows})
            extra = {k: summary[k] for k in ('goal_reached', 'return_at_least_minus_100', 'falls', 'finished_course') if k in summary}
            print(f"{path.split('/')[-1]:>24} {mode:>7}: mean {summary['mean_return']:8.2f} sd {summary['std_return']:7.2f} | {extra}")
    with open(a.out, 'w') as f:
        json.dump({'config': a.config, 'results': results}, f, indent=1)


if __name__ == '__main__':
    main()
