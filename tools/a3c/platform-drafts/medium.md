# A3C: from scoring actions to choosing them

![Four workers fly their own landers and push updates to one shared network with an actor head and a critic head; in update 1, each action's probability moved the way its average rescaled advantage asked.](../../../assets/media/rl/a3c/a3c-hero.png)

*Learn the policy itself: a real LunarLander rollout, its advantages, and one asynchronous push to a shared network. Part 3 of [RL From Zero](https://medium.com/@a.shamsoshoara/rl-from-zero-reinforcement-learning-built-from-scratch-6f7472215597).*

[Part 2](https://medium.com/@a.shamsoshoara/dqn-when-a-table-is-not-enough-f00ea28fc09f) ended with a DQN that could climb out of MountainCar's valley. It learned how good each action was, then acted by taking the best one. It explored only because we pushed it to, with random actions held for 20 to 60 steps. Its policy was a side effect of its values.

This part makes the policy the thing we learn.

The algorithm is A3C, the Asynchronous Advantage Actor-Critic, and the task is landing on the Moon. It adds three ideas:

- **An actor:** a network that outputs the probability of each action, and learns from what its choices led to.
- **A critic:** a second head on the same network that says what it expected, so the actor learns from the surprise, the *advantage*.
- **Four workers** that fly at the same time and push their updates to one shared network, with no replay buffer.

Every number below comes from a training run of the repository's A3C that I recorded for this article: real rollouts, advantages, pushes and saved checkpoints. Two more runs of the same recipe appear where noted. The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/a3c/) lets you step through them yourself.

## Landing on the Moon

LunarLander puts a small craft above the Moon's surface, with a flat pad between two flags and different ground every episode. Each step, the agent chooses one of four actions.

```text
state      x, y, x speed, y speed, angle, spin, left leg down, right leg down
actions    do nothing, left engine, main engine, right engine
reward     closer to the pad, slower and level: more; each leg touching: +10
           main engine: -0.3 per step; side engine: -0.03 per step
           comes to rest: +100; crashes or flies off: -100
ends       at rest, crash, off the screen, or 1,000 steps
solved     an average return of at least 200 over 100 episodes
```

Unlike MountainCar, the reward points the way at every step. The hard part is turning that steady feedback into a good way to act.

## Learn the policy, not just the values

DQN's network had one output per action: a score. An actor network outputs a probability for each action instead, π(a | s). To act, the agent *samples* from those probabilities. With all four near 0.25, that is close to random; as learning sharpens them, the same sampling becomes mostly deliberate. Exploration comes from the policy itself.

How should the probabilities change? Make actions that led to good outcomes more likely and the rest less likely. Writing ∇ for the gradient with respect to the weights, the policy gradient says how much:

```text
∇J ≈ average of [ ∇ log π(a_t | s_t) × G_t ]
```

*G_t* is the return that actually followed the action at step *t*. The gradient of log π points toward making that action more likely, and each sample pulls that way in proportion to its return. Why the log? It equals the gradient of π divided by π. An action the policy rarely takes is also sampled rarely, and dividing by π makes up for that.

## Better than what you expected

There is a catch. An untrained lander crashes: in the recorded run, 92 of the first 100 training episodes ended in a crash, with returns averaging −180. With the formula above, nearly every sampled action gets pushed down, good ones included. The update is right on average, but each one is mostly noise.

The fix is to subtract a baseline, a guess of how good this situation usually is:

```text
∇J ≈ average of [ ∇ log π(a_t | s_t) × (G_t − b(s_t)) ]
```

Because the probabilities sum to 1, the expected gradient of log π is zero, so subtracting anything that does not depend on the action leaves the expected update unchanged. What it removes is noise: now an action is pushed up only if it did *better than expected*.

![The policy-gradient lab: 40 learners on one situation with three noisy choices. With a learned baseline, 38 of 40 settle on the best choice.](media/lab.png)

*From the interactive version's lab, which runs in the browser on a one-situation problem with three choices. It is not LunarLander.*

In the lab, 20 of 40 learners preferred the best choice after 600 updates without a baseline, and 38 with a learned one. It also shows a second safeguard: with the baseline on, large steps and no entropy bonus, 17 learners got stuck on a worse choice; an entropy bonus of 0.3, which rewards keeping the probabilities spread out, cut that to 6.

## The critic and the n-step return

For LunarLander, the baseline is the critic: a second head on the same network that predicts the value of each state, V(s). The network has a shared body of two layers of 128 units, then four policy outputs and one value: 18,309 weights and biases, trained together.

Each worker collects up to 20 steps, then builds returns backward from the end of the rollout:

```text
R_t = r_t + 0.99 × R_(t+1)
```

The recursion starts from the critic's value of the state after the rollout, or from 0 if the episode truly ended at the rollout's last step; a time limit still uses the critic's value. The advantage is how much better the return turned out than the critic predicted: A_t = R_t − V(s_t).

Real numbers from update 18 of the recorded run, a rollout that ended when the lander crashed at the edge of the screen. The recipe trains on rewards times 0.01, so the −100 crash becomes −1:

```text
last step:   R = −1 + 0.99 × 0 = −1,             A = −1 − (−0.058) = −0.942
one earlier: R = −0.0638 + 0.99 × (−1) = −1.054,  A = −1.054 − (−0.0583) = −0.996
```

The barely trained critic expected about −0.06 at both steps. All 13 advantages in the rollout came out negative, from −1.54 to −0.94.

## Rescaling, and what it hides

This recipe then rescales each rollout's advantages to mean 0 and spread 1. That puts the actor term on the same scale in every rollout, whatever the size of the rewards. The price: each update compares the steps of *one rollout* with each other. In update 18, the mean was −1.286 and the spread 0.182, so the crash step's −0.942 became +1.89, the highest in its rollout. Every step did worse than expected; after rescaling, the least-bad ones count as good.

Rescaling can also erase a lesson. In update 9,872 the lander had settled on the pad and chose "do nothing" for its last 12 steps, earning the +100 landing reward. Every raw advantage was large and positive. But rescaled advantages average to zero, and every step took the same action from the same resting state, so the push cancels out: that action's probability moved by −0.025 percentage points. The critic did learn, its value rising from −0.017 to 0.000.

## One loss, one push

The actor term, the critic term and an entropy bonus combine into one loss:

```text
L = −mean(Â × log π(a | s)) + 0.01 × mean((V(s) − R)²) − c_H × mean(H)
```

H is the entropy of the policy's probabilities, highest when all four actions are equally likely, and c_H its weight. For update 18:

```text
L = 0.002811 + 0.01 × 1.6869 − 0.1499 × 1.3774 = −0.1868
```

![Update 1 of the recorded run, opening on its effect: each action's average rescaled advantage and the change in its probability, then the update's phases.](media/first-update.gif)

*One recorded update. The first frame is its result: per action, the average rescaled advantage of its samples and the change in its probability.*

In the very first update, every action moved the way its average rescaled advantage asked. The left engine's samples beat the rollout's average (+0.68) and its probability rose 1.35 points; the main engine's averaged −0.45 and it fell 1.30 points. Later updates are muddier: across the run, only about two thirds of actions moved the way their rescaled advantage asked within an update. In a late crash, update 14,524, all four moved slightly *against* it. Two things can outweigh one rollout: shared Adam's step follows a running average of recent gradients from all four workers, to which this rollout adds a tenth, and the entropy bonus pulls the likeliest action, the main engine at 0.51, back down. This run does not separate the two. Each update is a nudge; the policy is the sum of about 26,000 of them.

## Four workers, one network

Part 2 needed a replay buffer because consecutive experience is nearly identical. A3C runs four workers instead, each flying its own lander with its own copy of the network. A worker flies up to 20 steps, computes the gradient on its copy, takes a short lock, pushes the gradient to the shared network, copies the new weights back, and flies on.

![Pushes by worker in the order the run applied them, the four workers' flights at mid-run, how stale each push was, and three runs with the same seed.](media/async.png)

*Recorded from the run. Same code and seed in all three runs at the bottom; only the order of pushes differed.*

Because the workers interleave, each copy is a little out of date when it pushes. In the recorded run, 21,611 of 25,786 pushes, 84%, arrived exactly 3 updates after the worker last refreshed, nearly always one push from each of the other three in between. In two lightly recorded runs of the same recipe, the share was 77% and 75%. And there is no replay: at update 12,893 the four workers were at steps 120, 20, 60 and 40 of different episodes, so consecutive pushes come from different situations, and each transition is used once.

The cost is variability. Flown greedily, always taking the most likely action, from the same 10 test starts, three runs with the same code and the same seed ended at 175.6, −140.8 and −24.3. One had reached 186.1 at step 300,000 before falling apart.

## The update in code

From the [RL-from-zero A3C source, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/f1563be804410939adf0b45ff93fd6f09f589cc3/A3C). Excerpts, not standalone programs.

**The loss, excerpt from `A3CAgent.compute_loss`.**

```python
adv = advantages.detach()
if normalize_advantages:
    adv = (adv - adv.mean()) / (adv.std(unbiased=False) + 1e-8)
policy_loss = -(adv * log_probs).mean()
value_loss = F.mse_loss(values, returns.detach())
entropy = entropies.mean()
loss = policy_loss + self.value_loss_coef * value_loss - ent_coef * entropy
```

**The push, adapted from `A3CAgent.apply_gradients`: the non-finite checks, the starting `zero_grad`, the learning-rate checks and bookkeeping are omitted, and the refresh from its `finally` block is shown inline.**

```python
with self._lock():
    clip_grad_norm_(local_model.parameters(), limit, error_if_nonfinite=True)
    for global_param, local_param in zip(self.model.parameters(),
                                         local_model.parameters()):
        global_param.grad = local_param.grad.detach().clone()
    for group in self.optimizer.param_groups:
        group["lr"] = learning_rate
    self.optimizer.step()
    local_model.load_state_dict(self.model.state_dict())
```

The original A3C paper applied updates without a lock, in the style of Hogwild; this implementation takes a short one so the weights and Adam's statistics always come from the same update.

## Watching training

The recorded run saved a checkpoint every 10,000 steps instead of the recipe's 50,000, its only change; the recording hooks only read values. Each checkpoint flies the same 10 starts greedily:

![Saved checkpoints of the recorded run flying the same start, opening on the best of them, then one complete greedy landing.](../../../assets/media/rl/a3c/a3c-training.gif)

*Greedy flights from the recorded run. The best checkpoint is chosen on these same 10 starts, so it is a demonstration, not a benchmark.*

The first landing during training came at step 122,507, and the first on the pad at step 190,323. Greedy flying looks good earlier: step 170,001 averaged 208.2 over the 10 starts. But the policy swings. At step 200,016 it hovered until the time limit on all 10 starts; at step 270,007 it flew off the screen on 9; ten thousand steps later, at step 280,035, it averaged 223.3 with 8 pad landings. About 500 pushes took it from flying away to landing well. The learning rate and the gradient clip bound how far each step moves the weights, but nothing in A3C limits how much a stretch of updates changes how the policy acts.

## The real repository agent

The repository's agent comes from an earlier training run, saved at step 250,004; its checkpoint does not record that run's exact settings. The repository's selection step flew the saved snapshots greedily on separate development episodes and kept this one.

![The repository's saved greedy A3C agent slowing down, steering between the flags and settling on the pad.](../../../assets/media/rl/a3c/lunarlander-a3c.gif)

*The committed repository GIF: the three highest-return landings of eight greedy episodes, so a showcase rather than a success rate.*

Flown greedily on 200 new episodes with no filtering, it averaged 210.68 with a standard deviation of 60.32, meeting the benchmark of 200. It came to rest in 192 of 200 episodes, 135 on the pad, crashed 8 times and never timed out. Re-running the repository's evaluator reproduced both 100-episode summaries exactly.

```bash
git clone https://github.com/AlirezaShamsoshoara/RL-from-zero.git
cd RL-from-zero
git checkout f1563be804410939adf0b45ff93fd6f09f589cc3
export UV_PROJECT_ENVIRONMENT="$PWD/.venv-a3c"
uv venv "$UV_PROJECT_ENVIRONMENT" --python 3.12
uv sync --locked
WANDB_MODE=offline OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 \
  uv run python -m A3C.main train --config A3C/configs/lunarlander.yaml
```

## What these results do not show

- **"A3C solves LunarLander."** One selected checkpoint from one run meets the benchmark. Three same-seed runs ended far apart, and in four earlier runs in the repository's records, the snapshot with the best training average scored 28.35 to 123.58 when flown greedily.
- **"A good training curve means a good policy."** Training is flown with sampled actions, deployment greedily. In one of the repository's earlier runs, the snapshot with the best 20-episode training average, 208.84, averaged only 101.75 greedily.
- **"Each update makes good actions more likely."** On average. A single update compares one rollout's steps, shares one network across states and carries Adam's running average of recent gradients: about a third of actions moved against their rescaled advantage within an update.
- **"Parallel workers are free speed."** Here they replace the replay buffer, and they make every run depend on the order updates arrive.

## Next: keep each step close to the last policy

A3C learns the policy directly, explores by sampling it, and judges each action against a critic. What it does not control is how far the policy's behavior moves over a stretch of updates. Part 4 is TRPO, which adds one rule: each update must keep the new policy close to the old one, measured by how differently the two would act.

## References and companion material

- [Interactive A3C companion](https://alirezashamsoshoara.github.io/blog/rl-from-zero/a3c/): the policy-gradient lab, recorded updates, the four workers and every saved checkpoint.
- Mnih and colleagues, *Asynchronous Methods for Deep Reinforcement Learning* (2016), [arXiv:1602.01783](https://arxiv.org/abs/1602.01783).
- Williams, *Simple statistical gradient-following algorithms for connectionist reinforcement learning* (1992), [doi:10.1007/BF00992696](https://doi.org/10.1007/BF00992696).
- Niu, Recht, Ré and Wright, *Hogwild!* (2011), [arXiv:1106.5730](https://arxiv.org/abs/1106.5730).
- Sutton and Barto, *Reinforcement Learning: An Introduction*, second edition, [the authors' book page](http://incompleteideas.net/book/the-book-2nd.html); Chapter 13 covers policy gradients and actor-critic methods.
- [Pinned RL-from-zero A3C source](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/f1563be804410939adf0b45ff93fd6f09f589cc3/A3C/a3c/agent.py) and [Gymnasium LunarLander documentation](https://gymnasium.farama.org/environments/box2d/lunar_lander/).
