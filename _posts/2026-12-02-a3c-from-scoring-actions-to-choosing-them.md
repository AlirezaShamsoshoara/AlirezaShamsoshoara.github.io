---
title: "A3C: from scoring actions to choosing them"
date: 2026-12-02
layout: rl-article
hero_image: /assets/media/rl/a3c/a3c-hero.svg
hero_alt: "One recorded A3C update: a worker's LunarLander rollout, its action probabilities and advantages, and the push to the shared network that four workers update in turn."
permalink: /blog/rl-from-zero/a3c/
medium_url: https://medium.com/@a.shamsoshoara/a3c-from-scoring-actions-to-choosing-them-1ba75355a15c
substack_url: https://ali1956283.substack.com/p/a3c-from-scoring-actions-to-choosing
categories: [interesting-blogs, reinforcement-learning]
series: rl-from-zero
series_part: 3
tags: [rl-from-zero, a3c, interactive]
excerpt: "Learn the policy itself: follow a real LunarLander rollout through returns, advantages and one asynchronous push to a shared network."
card_image: /assets/media/rl/a3c/a3c-card.png
read_time: true
stylesheets:
  - /assets/css/rl/a3c.css
scripts:
  - /assets/js/rl/article-common.mjs
  - /assets/js/rl/a3c-article.mjs
series_label: "03 · A3C"
lede: "A lander, four workers and one shared network. Learn which actions to take, judge them against a critic, and see why every update is only a nudge."
read_time_text: "Interactive explainer · 22-minute read"
jump_links:
  - href: "#a3c-lab-title"
    label: "Try the policy-gradient lab ↓"
  - href: "#a3c-update-title"
    label: "Step through an update ↓"
  - href: "#a3c-async-title"
    label: "Watch the four workers ↓"
  - href: "#follow-the-equations-into-the-code"
    label: "Read the code ↓"
footer_part_label: "Part 03 of RL From Zero"
previous_part:
  url: /blog/rl-from-zero/dqn/
  title: "DQN: when a table is not enough"
next_part:
  url: /blog/rl-from-zero/trpo/
  title: "TRPO: how far can one update go?"
next_teaser: "Next: what if every update had to stay close to the policy it started from?"
---

[Part 2](/blog/rl-from-zero/dqn/) ended with a DQN that could climb out of MountainCar's valley. It learned how good each action was, then acted by taking the best one. It explored only because we pushed it to, with random actions held for 20 to 60 steps. Its policy was a side effect of its values.

This part makes the policy the thing we learn.

The algorithm is A3C, the Asynchronous Advantage Actor-Critic, and the task is landing on the Moon. A3C adds three ideas, in the order this post builds them:

- **An actor:** a network that outputs the probability of each action, and learns from what its choices led to.
- **A critic:** a second head on the same network that says what it expected, so the actor learns from the surprise. That surprise is the *advantage*.
- **Four workers** that fly at the same time and push their updates to one shared network, with no replay buffer.

Figure 1 is a small lab that runs in your browser. Figures 2 to 4 replay a real training run of the repository's A3C, recorded for this post: the same rollouts, advantages, pushes and saved checkpoints (Figure 3 adds two more runs of the same recipe, B and C). Figure 5 is the repository's own trained agent.

## Landing on the Moon

LunarLander puts a small craft above the Moon's surface. A flat landing pad sits between two flags, and the ground around it is different every episode. At each step the agent chooses one of four actions: do nothing, fire the left engine, fire the main engine, or fire the right engine.

<div class="rlql-map-matrix" role="img" aria-label="LunarLander's state, actions, rewards and episode end.">
<pre class="rlql-map-grid"><code>state      x, y, x speed, y speed, angle, spin, left leg down, right leg down
actions    do nothing, left engine, main engine, right engine
reward     closer to the pad, slower and level: more; each leg touching: +10
           main engine: −0.3 per step; side engine: −0.03 per step
           comes to rest: +100; crashes or flies off: −100
ends       at rest, crash, off the screen, or 1,000 steps
solved     an average return of at least 200 over 100 episodes</code></pre>
</div>

The state is eight real numbers, so a table is out again, as in Part 2. But this time the hard part is not finding the goal by accident. LunarLander's reward points the way at every step. The hard part is turning that steady stream of feedback into a good way to act.

## Learn the policy, not just the values

DQN's network had three outputs, one score per action. An actor network instead outputs a probability for each action:

<p class="rl-equation"><code>π(a | s; theta) = probability of taking action a in state s</code></p>

To act, the agent *samples* from these probabilities. Early on, with all four near 0.25, that is close to random. As learning sharpens the probabilities, the same sampling becomes mostly deliberate. Exploration is no longer bolted on from outside, as it was for DQN. It comes from the policy itself.

How should the probabilities change? Make actions that led to good outcomes more likely, and actions that led to bad outcomes less likely. Writing ∇ for the gradient with respect to the weights, the policy gradient says how much:

<p class="rl-equation"><code>∇J ≈ average of [ ∇ log π(a<sub>t</sub> | s<sub>t</sub>) × G<sub>t</sub> ]</code></p>

Here *J* is the expected return, and *G<sub>t</sub>* is the return that actually followed the action taken at step *t*. The gradient of log π is the direction that makes that action more likely. Each sample pulls the weights that way in proportion to its return. Why the log? The gradient of log π is the gradient of π divided by π. An action the policy rarely takes is also sampled rarely, and dividing by π makes up for that, so over many samples each action is judged by what it leads to, not by how often it happens to be tried.

## Better than what you expected

There is a catch, and LunarLander shows it at once. An untrained lander crashes: in the recorded run, 92 of the first 100 training episodes ended in a crash, and their returns averaged −180. With the formula above, nearly every sampled action gets pushed down, the good ones included, just less than the bad ones. The update is correct on average, but each one is mostly noise.

The fix is to subtract a baseline, a guess of how good this situation usually is:

<p class="rl-equation"><code>∇J ≈ average of [ ∇ log π(a<sub>t</sub> | s<sub>t</sub>) × (G<sub>t</sub> − b(s<sub>t</sub>)) ]</code></p>

This changes nothing on average. The probabilities of all actions sum to 1, so the expected gradient of log π is zero, and subtracting anything that does not depend on the action leaves the expected update the same. What it changes is the noise. Now an action is pushed up only if it did *better than expected*.

{% include rl/a3c-lab.html %}

With seed 3 and small steps, 20 of the 40 learners preferred the best choice after 600 updates without a baseline. With a learned baseline, 38 did. The lab also shows a second safeguard. With the baseline on, large steps and no entropy bonus, 17 learners got stuck on a worse choice: an early lucky streak pushed its probability near 1 before the others were tried enough. An entropy bonus of 0.3, which rewards keeping the probabilities spread out, cut that to 6. The repository's recipe starts its bonus at 0.15 and lowers it to 0.01 as training goes on.

## The critic and the n-step return

For LunarLander the baseline is learned by the critic: a second head on the same network that predicts the value of each state, V(s), just as DQN predicted action values. The network here has a shared body of two layers of 128 units, then two heads: four policy outputs and one value. That is 18,309 weights and biases, all trained together.

A3C does not wait for an episode to end. Each worker collects up to 20 steps, then builds a return for each step by working backward from the end of that rollout:

<p class="rl-equation"><code>R<sub>t</sub> = r<sub>t</sub> + gamma × R<sub>t+1</sub></code></p>

The recursion starts from the critic's value of the state after the rollout, which stands in for everything later, the same bootstrapping as Part 2's target. A rollout always stops when its episode ends. If the episode truly ended at its last step, with a crash, a landing or a flight off the screen, the recursion starts from 0 instead; a time limit still uses the critic's value. Then the advantage is how much better the return turned out than the critic's prediction:

<p class="rl-equation"><code>A<sub>t</sub> = R<sub>t</sub> − V(s<sub>t</sub>)</code></p>

Here are real numbers from update 18 of the recorded run, a rollout that ended when the lander crashed at the edge of the screen. This recipe trains on LunarLander's rewards times 0.01, so the −100 penalty becomes −1; LunarLander's own, unscaled score is called the *native* return. At the last step there is nothing to bootstrap from:

<p class="rl-equation"><code>R = −1 + 0.99 × 0 = −1, &nbsp; A = −1 − (−0.058) = −0.942</code></p>

One step earlier, the left engine's small fuel cost and the penalty for drifting away from the pad gave a reward of −0.0638:

<p class="rl-equation"><code>R = −0.0638 + 0.99 × (−1) = −1.054, &nbsp; A = −1.054 − (−0.0583) = −0.996</code></p>

The critic, barely trained at update 18, expected about −0.06 at both steps. It had no idea a crash was coming, so every one of the rollout's 13 advantages came out negative, from −1.54 to −0.94.

## Rescaling the advantages

This recipe adds one more step. Before the update, it rescales each rollout's advantages to have a mean of 0 and a spread of 1:

<p class="rl-equation"><code>Â<sub>t</sub> = (A<sub>t</sub> − mean of the rollout's A) / (spread of the rollout's A)</code></p>

That puts the actor term on the same scale in every rollout, whatever the size of the rewards, which helps with LunarLander's wide range. The price is that each update now compares the steps of *one rollout* with each other. In update 18, the mean advantage was −1.286 and the spread 0.182, so the crash step's −0.942 became +1.89, the highest in its rollout. Every step did worse than the critic expected; after rescaling, the least-bad ones count as good.

The rescaling can also erase a lesson. In update 9,872 the lander had settled on the pad and chose "do nothing" for its last 12 steps, earning the +100 landing reward. All 12 raw advantages were large and positive, about +0.9 to +1.0. But rescaled advantages always average to zero, and every step took the same action from the same resting state, so the push on that action cancels out. Its probability moved by −0.025 percentage points. The actor learned almost nothing from its first landing on the pad; the critic did, and its value for those states rose from −0.017 to 0.000. Over thousands of rollouts the comparisons add up, but no single update tells the whole story.

## One loss, one step

The actor term, the critic term and the entropy bonus combine into one loss, averaged over the rollout:

<p class="rl-equation"><code>L = −mean(Â × log π(a | s)) + 0.01 × mean((V(s) − R)<sup>2</sup>) − c<sub>H</sub> × mean(H)</code></p>

Here H is the entropy of the policy's probabilities at each state, highest when all four actions are equally likely, and c<sub>H</sub> is the entropy weight.

For update 18, with the entropy weight at 0.1499 early in training:

<p class="rl-equation"><code>L = 0.002811 + 0.01 × 1.6869 − 0.1499 × 1.3774 = −0.1868</code></p>

The critic's term is weighted by only 0.01. The recipe's notes explain why: the two heads share one body, and a larger weight can let value gradients drown out the policy's signal. The entropy is close to its maximum for four actions, log 4 ≈ 1.386, because the untrained policy is still nearly uniform. One gradient step on this loss changes both heads at once.

{% include rl/a3c-update.html %}

Step through the four updates and watch the Effect phase. In the first update, all four actions moved the way their average rescaled advantage asked. The left engine's samples were better than the rollout's average, +0.68, and its probability rose by 1.35 points. The main engine's averaged −0.45, and it fell by 1.30 points. The starting states are so alike that the network moved each action's probability almost everywhere at once, the same sharing Part 2 showed for values.

Later updates are muddier. Across the whole run, only about two thirds of actions moved the way their rescaled advantage asked within an update. In the late crash at update 14,524, all four moved *against* it, by at most about a tenth of a point. Two things can outweigh one rollout. Shared Adam's step follows a running average of recent gradients from all four workers, to which this rollout adds a tenth. And the entropy bonus pulls the most likely action, the main engine at 0.51, back down. This run does not separate the two. Only the very first update depends on its own rollout alone. Each update is a nudge, and the policy is the sum of about 26,000 of them.

## Four workers, one network

Part 2 needed a replay buffer because consecutive experience is nearly identical. A3C gets fresh, varied data another way: it runs four workers at once, each flying its own lander in its own copy of the environment.

Each worker keeps a private copy of the network. It flies up to 20 steps with that copy, computes the gradient of the loss on it, and pushes the gradient to the shared network. The push takes a short lock, so the shared weights and Adam's statistics stay consistent. Then the worker copies the new shared weights and flies on. Nobody waits for anybody else, except for that brief lock.

{% include rl/a3c-async.html %}

Because the workers interleave, each one's copy is a little out of date when it pushes. Call the number of pushes that landed in between its *staleness*. In the recorded run, 21,611 of the 25,786 pushes, 84%, had a staleness of exactly 3, nearly always one push from each of the other three workers. In runs B and C, recorded lightly, the share was 77% and 75%. The gradient was computed for weights that no longer quite exist. That is the "asynchronous" in A3C, and it tends to work because each step is small.

The middle panel shows why no replay buffer is needed. At update 12,893, the four workers were at steps 120, 20, 60 and 40 of different episodes, over different ground. Consecutive pushes come from different situations. Unlike DQN's replay, each transition is used in exactly one update and then thrown away: A3C learns only from what a recent copy of its policy just did.

The bottom panel shows one cost of asynchrony: a run cannot be repeated. Three runs with the same code and the same seed differ only in the order in which their pushes happened to arrive, and they end in very different places. Flown greedily, always taking the most likely action, from the same 10 test starts, their policies at 500,000 steps averaged 175.6, −140.8 and −24.3 for runs A, B and C. Run C had reached 186.1 at step 300,000, and then fell apart.

## Follow the equations into the code

The excerpts below come from the [RL-from-zero A3C source, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/f1563be804410939adf0b45ff93fd6f09f589cc3/A3C). They are excerpts, not standalone programs.

<p class="rlql-code-caption"><strong>Collect a rollout, then build returns and advantages.</strong> Adapted from <code>worker_process</code> in <code>A3C/a3c/worker.py</code>; the step budget, vector environments, time-limit endpoints and episode bookkeeping are omitted, as are recording rewards and episode boundaries, stacking them into tensors and computing the bootstrap value <code>last_value</code>.</p>

```python
for _ in range(cfg.t_max):
    state = torch.tensor(obs, dtype=torch.float32, device=device)
    action, log_prob, entropy, value = local_model.act(state)
    next_obs, reward, terminated, truncated, infos = env.step(int(action.item()))
    log_probs.append(log_prob)
    values.append(value)
    entropies.append(entropy)
    obs = next_obs
    if terminated or truncated:
        obs, _ = env.reset()
        break

returns_t = compute_returns(rewards_t, boundaries_t, last_value, cfg.gamma,
                            terminations=terminations_t,
                            next_values_sequence=endpoint_values_t)
advantages = returns_t - values_t
```

`local_model.act` samples the action from the policy's probabilities and returns its log-probability, the policy's entropy and the critic's value, all still attached to the computation graph for the gradient later. A rollout stops early when its episode ends, so it never mixes two episodes.

<p class="rlql-code-caption"><strong>Returns, working backward.</strong> The final loop of <code>compute_returns</code> in <code>A3C/a3c/utils.py</code>; <code>recursive_return</code> starts as <code>last_value</code>.</p>

```python
for step in reversed(range(len(rewards))):
    bootstrap = torch.where(boundaries[step], endpoints[step], recursive_return)
    bootstrap = torch.where(terminals[step], torch.zeros_like(bootstrap), bootstrap)
    recursive_return = rewards[step] + gamma * bootstrap
    returns[step] = recursive_return
```

A true ending (a crash or a landing) zeroes the bootstrap. A time limit does not: the episode was cut off, not finished, so it uses the critic's value of the actual final state, as DQN's done mask did.

<p class="rlql-code-caption"><strong>The loss.</strong> Excerpt from <code>A3CAgent.compute_loss</code> in <code>A3C/a3c/agent.py</code>, after its input checks.</p>

```python
adv = advantages.detach()
if normalize_advantages:
    adv = (adv - adv.mean()) / (adv.std(unbiased=False) + 1e-8)
policy_loss = -(adv * log_probs).mean()
value_loss = F.mse_loss(values, returns.detach())
entropy = entropies.mean()
loss = policy_loss + self.value_loss_coef * value_loss - ent_coef * entropy
```

`detach` stops gradients from flowing into the advantages and returns: the actor treats them as fixed numbers, exactly as DQN treated its target.

<p class="rlql-code-caption"><strong>The push.</strong> Adapted from <code>A3CAgent.apply_gradients</code> in <code>A3C/a3c/agent.py</code>: the non-finite checks, the starting <code>zero_grad</code>, the <code>limit</code> setup, the check for a missing learning rate and the recording of the applied learning rate are omitted, and the refresh from its <code>finally</code> block, which runs when <code>sync</code> is set, is shown inline.</p>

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

The worker's gradients become the shared network's gradients, shared Adam takes one step, and the worker immediately copies the result. The original A3C paper applied updates without any lock, in the style of Hogwild. This implementation takes a short lock so that the weights and Adam's statistics always come from the same update.

## Watch training, checkpoint by checkpoint

The recipe saves a checkpoint every 50,000 steps; the recorded run changed only that, to 10,000, to give Figure 4 more frames. Its recording hooks only read values: they draw no random numbers and change no weights, gradients or Adam statistics. They do slow each push a little, and in A3C timing changes the order of pushes, as any run's timing does. Figure 4 flies each checkpoint greedily from the same 10 starts.

{% include rl/a3c-training.html %}

Learning to land takes a while. During training, the lander's first landing came at step 122,507, and its first on the pad at step 190,323. Over all 1,859 training episodes it landed 164 times and crashed 1,460, because a sampled policy keeps exploring. Greedy flying looks better much earlier: the checkpoint at step 170,001 averaged 208.2 over the 10 starts and crashed on only 1 of them, while 803 of the 1,120 training episodes after that step still crashed.

Then look how unstable the greedy policy is. At step 200,016 it hovered until the 1,000-step limit on all 10 starts. At step 270,007 it flew off the screen on 9 of them. Ten thousand steps later, at step 280,035, it averaged 223.3, landing on the pad from 8 starts. Ten thousand steps is about 500 pushes, and they were enough to swing the policy from flying away to landing well. The learning rate and the gradient clip bound how far each step moves the weights, but nothing in A3C limits how much a stretch of updates changes how the policy acts. That is the problem the next part takes on.

The line and the dots also measure different things. The line is the average return of recent training episodes, flown with sampled actions; the dots are greedy. The repository's own records show why the difference matters: in one of its earlier runs, the snapshot with the best 20-episode training average, 208.84, averaged only 101.75 when flown greedily.

## The real repository agent

The repository's agent comes from an earlier training run, saved at step 250,004; the checkpoint does not record that run's exact settings. The repository's selection step flew the saved snapshots greedily on separate development episodes and kept this one.

<p class="rlql-code-caption"><strong>Recipe settings.</strong> Selected fields from <code>A3C/configs/lunarlander.yaml</code>, values unchanged but reordered, not a complete config. Runs A, B and C used them; the repository agent's own run settings are not recorded.</p>

```yaml
env_id: LunarLander-v3
num_workers: 4
t_max: 20
total_steps: 500000
gamma: 0.99
entropy_coef: 0.15
anneal_entropy: true
entropy_coef_end: 0.01
value_loss_coef: 0.01
learning_rate: 0.001
anneal_lr: true
max_grad_norm: 40.0
normalize_advantages: true
reward_scale: 0.01
hidden_sizes: [128, 128]
```

Both the learning rate and the entropy weight shrink linearly as training goes on, so late updates are smaller and push less toward random actions than early ones.

{% include rl/a3c-native.html %}

Flown greedily on 200 new episodes, with no filtering, the selected checkpoint averaged 210.68 with a standard deviation of 60.32. That meets LunarLander's benchmark of 200. It came to rest on the ground in 192 of the 200 episodes, 135 of them on the pad, crashed 8 times and never hit the time limit. Re-running the repository's evaluator reproduced both 100-episode summaries exactly: 212.04 on seeds 380000 to 380099 and 209.32 on 580000 to 580099. On the 10 test starts of Figure 4, it averaged 202.3 and landed all 10 times.

<p class="rlql-code-caption"><strong>Fresh environment and training.</strong> Runnable shell commands. Offline W&amp;B keeps metrics locally without uploading.</p>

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

<p class="rlql-code-caption"><strong>Select a checkpoint, then evaluate it.</strong> Selection uses its own development seeds; the evaluator reports every episode. Your run will differ from the recorded one.</p>

```bash
uv run python -m A3C.utils.select_checkpoint \
  --config A3C/configs/lunarlander.yaml --episodes 20 --seed 90000
uv run python -m A3C.utils.evaluate --episodes 100 --seed 380000 \
  --out review/selected-native-evaluation.json
```

## What these results do not show

**"A3C solves LunarLander."** One selected checkpoint from one run meets the benchmark. The three runs in Figure 3 show how far other runs can land from it, and in four earlier runs in the repository's records, the snapshot with the best training average scored between 28.35 and 123.58 when flown greedily.

**"A good training curve means a good policy."** Training scores are flown with sampled actions; deployment is greedy. In Figure 4 the two disagree often, and in one of the repository's earlier runs the best training window, 208.84, belonged to a snapshot that averaged 101.75 greedily.

**"Each update makes good actions more likely."** On average, yes. A single update in this recipe compares the steps of one rollout, shares one network across all states, and moves with Adam's running average of recent gradients: about a third of actions moved against their rescaled advantage within an update, and Figure 2's late crash moved all four the other way.

**"Parallel workers make it faster for free."** Here they replace the replay buffer, and they make every run depend on the order in which updates arrive. Runs A, B and C used the same seed and still ended far apart.

**"The critic's values are accurate."** The critic trains on the sampled policy with scaled rewards, and evaluation is greedy. The repository reports its initial-state values against greedy returns as a diagnostic of that mismatch, not as proof of accuracy.

## Next: keep each step close to the last policy

A3C learns the policy directly, explores by sampling it, and judges each action against a critic. What it does not control is how far the policy's behavior moves. Figure 4 showed 500 pushes taking the lander from flying off the screen to landing on the pad, and other stretches undoing good policies just as fast.

Part 4 is TRPO, which adds one rule: each update must keep the new policy close to the old one, measured by how differently the two would act. Keep the picture from this post: sample, compare against what you expected, take one small step. TRPO decides how small.

## References and further reading

- Mnih and colleagues, **Asynchronous Methods for Deep Reinforcement Learning** (2016), where A3C comes from: [arXiv:1602.01783](https://arxiv.org/abs/1602.01783).
- Williams, **Simple statistical gradient-following algorithms for connectionist reinforcement learning** (1992), *Machine Learning* 8, 229-256, the REINFORCE policy gradient: [doi:10.1007/BF00992696](https://doi.org/10.1007/BF00992696).
- Niu, Recht, Ré and Wright, **Hogwild!: A Lock-Free Approach to Parallelizing Stochastic Gradient Descent** (2011): [arXiv:1106.5730](https://arxiv.org/abs/1106.5730).
- Sutton and Barto, **Reinforcement Learning: An Introduction**, second edition (2018), [the authors' book page](http://incompleteideas.net/book/the-book-2nd.html). Chapter 13 covers policy gradients, baselines and actor-critic methods.
- **RL-from-zero**, [the A3C agent source used here, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/f1563be804410939adf0b45ff93fd6f09f589cc3/A3C/a3c/agent.py), with the [worker](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/f1563be804410939adf0b45ff93fd6f09f589cc3/A3C/a3c/worker.py) and [the returns](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/f1563be804410939adf0b45ff93fd6f09f589cc3/A3C/a3c/utils.py).
- **Gymnasium**, [LunarLander environment documentation](https://gymnasium.farama.org/environments/box2d/lunar_lander/), for the physics, rewards and episode limits.
