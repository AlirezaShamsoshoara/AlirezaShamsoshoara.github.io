---
title: "PPO: can a simple clip do a trust region's job?"
date: 2026-12-31
layout: rl-article
hero_image: /assets/media/rl/ppo/ppo-hero.svg
hero_image_mobile: /assets/media/rl/ppo/ppo-hero-mobile.svg
hero_alt: "Left: CartPole late in training, in update 119 of the recorded run. Right: update 1, the probability ratio of 600 randomly drawn samples after its four passes, against their advantage, with the clip band from 0.8 to 1.2."
permalink: /blog/rl-from-zero/ppo/
medium_url: https://medium.com/@a.shamsoshoara/ppo-can-a-simple-clip-do-a-trust-regions-job-fe2b8ea96fd8
substack_url: https://ali1956283.substack.com/p/ppo-can-a-simple-clip-do-a-trust
categories: [interesting-blogs, reinforcement-learning]
series: rl-from-zero
series_part: 5
tags: [rl-from-zero, ppo, interactive]
excerpt: "Reuse each batch for several passes of ordinary gradient steps, and switch off a sample's push once its probability has moved far enough."
card_image: /assets/media/rl/ppo/ppo-card.png
read_time: true
stylesheets:
  - /assets/css/rl/ppo.css
scripts:
  - /assets/js/rl/article-common.mjs
  - /assets/js/rl/ppo-article.mjs
series_label: "05 · PPO"
lede: "A cart, a pole and one line of code that switches a sample's push off once it has moved far enough: the clip."
read_time_text: "Interactive explainer · 20-minute read"
jump_links:
  - href: "#ppo-lab-title"
    label: "Try the clip lab ↓"
  - href: "#ppo-update-title"
    label: "Step through an update ↓"
  - href: "#ppo-sweep-title"
    label: "Turn the clip off ↓"
  - href: "#follow-the-equations-into-the-code"
    label: "Read the code ↓"
footer_part_label: "Part 05 of RL From Zero"
previous_part:
  url: /blog/rl-from-zero/trpo/
  title: "TRPO: how far can one update go?"
next_teaser: "Next: what if we drop the critic and grade each answer against other answers to the same prompt?"
---

[Part 4](/blog/rl-from-zero/trpo/) ended with a question. TRPO measured every update by how much it changed what the policy does, the KL divergence between the old and new action probabilities, and kept it inside a bound. It paid for that with machinery: eleven Fisher-vector products per update, conjugate gradient and a line search. What if a simple clip could do the trust region's job?

PPO, Proximal Policy Optimization, keeps TRPO's goal and drops the machinery:

- **Several passes over each batch** with ordinary gradient steps, in small minibatches, instead of one carefully sized step.
- **A clipped objective:** once a sample's probability ratio has moved far enough in the direction its advantage wants, that sample stops pushing.
- **One network** with two heads, the policy and its critic, trained together.

Figure 1 is a small lab that runs in your browser. Figures 2 and 3 replay a training run of the repository's PPO, recorded for this post: every rollout, minibatch step and saved policy. The recording only reads values, and its checkpoints match an unrecorded run of the same code tensor for tensor. Figure 4 compares 12 shorter recordings, with the clip on and off. Figure 5 is the repository's own agent, which the recorded run reproduces weight for weight.

## Balancing CartPole

CartPole is a cart on a track with a pole hinged on top. Each step, the policy pushes the cart left or right. The pole starts nearly upright, and the episode ends when it tilts more than 12 degrees or the cart leaves the track.

<div class="rlql-map-matrix" role="img" aria-label="CartPole's state, actions, rewards and episode end.">
<pre class="rlql-map-grid"><code>state      cart position and velocity, pole angle and angular velocity
actions    push left, push right
reward     +1 for every step, including the last
ends       the pole tilts past 12 degrees or the cart leaves the track, or 500 steps
solved     an average return of at least 475</code></pre>
</div>

The network is small: 4 inputs, two shared layers of 64 units, then two heads, the policy's two action scores and the critic's value, 4,675 parameters in all. The recipe collects 2,048 steps with one copy of CartPole, then makes 4 passes over that batch in shuffled minibatches of 64: 128 gradient steps per update, with Adam at a learning rate of 3×10⁻⁴. Over 250,000 steps that is 123 updates, the last on a partial rollout of 144 steps.

## Reusing a batch, and why it goes wrong

PPO starts from the same surrogate as TRPO. The batch was collected by the old policy, so each sampled action is reweighted by how much more or less likely the new policy makes it, its probability ratio:

<p class="rl-equation"><code>r = π<sub>θ</sub>(a | s) / π<sub>old</sub>(a | s), &nbsp; L(θ) = average over the batch of r × Â</code></p>

Â is the advantage, rescaled within each minibatch to mean 0 and spread 1. TRPO took one bounded step on L. Taking many gradient steps instead is tempting: the batch is already paid for. But L keeps saying the same thing on every pass, more of the good actions and less of the bad ones, while the batch describes the old policy less and less. Nothing in L says stop. Later in this post, the same recipe with the clip switched off, which in this code removes the critic's clip too, moved the policy 50 to 160 times as far per update, measured by KL.

## The clip: stop pushing, not stop moving

PPO replaces each sample's term with the smaller of two values:

<p class="rl-equation"><code>L<sup>CLIP</sup>(θ) = average over the batch of min( r × Â, clip(r, 1 − ε, 1 + ε) × Â ), &nbsp; ε = 0.2</code></p>

For a good action, Â &gt; 0, the term grows with r until r = 1.2 and then goes flat: no gradient, no more push. For a bad action, Â &lt; 0, the push stops once r falls below 0.8. Together the two edges make the clip band, from 0.8 to 1.2. In the other direction the min keeps the unclipped term, so a sample that has moved the wrong way is always pulled back. The clip removes the incentive to move further. It does not forbid moving.

{% include rl/ppo-lab.html %}

With the lab's defaults, an uncertain policy, a step size of 0.25 and 10 passes, plain gradient steps keep pushing: the probability of pushing right climbs to 0.757, a KL of 0.154 from where it started. With the clip, both pushes switch off after 4 passes, at 0.621 and a KL of 0.030. The last pass crosses the edge at 0.6 a little: the clip stops the pushing, not the step that crosses the line.

Two other starts show the limits. Leaning wrong, at 20% right, the push on the right action stops at 0.24, but the push away from left keeps going until 0.36, so after 30 passes the right action's ratio is 1.81, far outside the band. Confident, at 90% right, the right action's ratio can never reach 1.2, because 1.2 × 0.9 is more than 1, so the clip never switches that push off; it only fades as the probability nears 1.

## One recorded update, pass by pass

Figure 2 replays real updates from the run. In update 1 the policy is still nearly random: the 2,048 steps hold 100 short episodes.

Advantages come from generalized advantage estimation, as in Parts 3 and 4: each step adds its own surprise, δ, and passes the rest back, discounted by γλ = 0.99 × 0.95 = 0.9405. The first episode of update 1 ends on step 19, when the pole tips past 12 degrees. That is a real end, so nothing is bootstrapped:

<p class="rl-equation"><code>A = 1 − (−0.0207) = 1.0207</code></p>

<p class="rl-equation"><code>one step earlier: δ = 1 + 0.99 × (−0.0207) − (−0.0083) = 0.9878, &nbsp; A = 0.9878 + 0.9405 × 1.0207 = 1.9478</code></p>

A time limit is different. In update 119 the policy balances for the full 500 steps, and the episode is cut off, not finished, so the critic's value of the last state stands in for the rest: A = 1 + 0.99 × 48.4085 − 48.1752 = 0.7492.

Then come the four passes. At the very first minibatch every ratio is 1, so the clip changes nothing: PPO starts with an ordinary policy gradient step. As the steps add up, the ratios spread out. The clip switched off 0.8% of the samples in pass 1, then 10.0%, 8.0% and 5.7% in passes 2 to 4; 242 of the 2,048 samples were switched off at least once. The KL to the policy that collected the batch was 0.0104 after the first pass and 0.0086 after the last.

{% include rl/ppo-update.html %}

The clip is not a wall. At the end of update 1, 261 samples, 12.7%, had ratios outside the band, between 0.75 and 1.36. For 142 of them the clip never switched anything off. Sample 1,116 is the clearest case. Its raw advantage, +1.15, was below the batch average, so its rescaled advantage was negative in every pass, and its own push lowered the probability of the action it took; the clip never switched that push off. That probability still rose from 0.423 to 0.575, a ratio of 1.36, because other samples' pushes move the same shared weights.

The critic gets the same treatment with the same ε, applied to its value predictions in return units. Its predictions started near 0, while its targets averaged about 8 in update 1. Each prediction's own push switches off once it has moved 0.2 from where the update started, and by the second pass of update 1 that had happened for every sample. This is a common implementation choice, one Engstrom and colleagues examine in the references, but with returns this large it holds the critic back: by update 119 the targets averaged 56 and the predictions only 48.

## All 123 updates

{% include rl/ppo-training.html %}

Every update stayed small. The median update ended 0.0037 from the policy that collected its data, the largest 0.0135, and only 5 of 123 ended above 0.01, the bound TRPO used in Part 4. Within an update the KL peaked at 0.0210, in update 116.

The clip itself rarely fired: averaged over the four passes, it switched off a median of 1.4% of the samples, and at most 6.1%. Yet a median of 1.9% of samples ended outside the band, and in update 119 a quarter did. Something else shapes the steps too: the gradient-norm clip at 0.5 rescaled 77% of all minibatch gradients before Adam used them. Adam divides by a running scale of the gradients, so this tames unusually large gradients rather than simply shortening each step. The repository also logs an approximate KL and warns above 0.03; every KL in this post is the exact one, averaged over all 2,048 states.

On 20 fixed test starts, the greedy policy, always the more likely push, first balanced for all 500 steps from every start after update 38, though not steadily: after updates 53, 77, 81, 96 and 101 it reached 500 steps from none of them. Sampling its pushes improved more slowly, from 24.5 before training to about 300 by update 30 and 497.1 after the last update.

## Does the clip matter? Turn it off

Gradient clipping, a small learning rate and the clip all shape each step. To see what the clip adds, the sweep trained the same recipe with the clip on and off, at 4 and 10 passes per update, three seeds each, and flew every final policy on 100 held-out episodes. In this code one setting, `clip_coef`, clips both the policy and the critic, so the runs without it lose both clips.

{% include rl/ppo-sweep.html %}

With the clip, the median update ended 0.0033 to 0.0037 from its collecting policy, and across all 6 runs and 738 updates no update ended farther than 0.0141. Every final greedy policy balanced for 500 steps in at least 99 of the 100 episodes. Ten passes learned three to four times sooner than four: the training average first reached 475 at 55,296 to 59,392 steps, against 194,560 to 223,232.

Without the clip, the median update moved the policy by a KL of 0.19 to 0.59, and the largest by 8.0. In a typical update of those runs the gradient-norm clip rescaled every minibatch gradient, and it still did not hold. One final greedy policy still balanced in all 100 episodes; the other five averaged between 12.8 and 396.7.

## Follow the equations into the code

The excerpts below come from the [RL-from-zero PPO source, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/8b06b9000bf0e30a14da4093316b8c66f7939221/PPO). They are excerpts, not standalone programs.

<p class="rlql-code-caption"><strong>Four passes over one batch.</strong> Excerpt from <code>train</code> in <code>PPO/main.py</code>: each pass shuffles the rollout and takes one gradient step per minibatch of 64.</p>

```python
for _ in range(cfg.update_iterations):
    indices = torch.randperm(len(b_obs), device=agent.device)
    for start in range(0, len(b_obs), cfg.minibatch_size):
        selected = indices[start : start + cfg.minibatch_size]
        batch = Batch(
            b_obs[selected],
            b_actions[selected],
            b_logprobs[selected],
            b_returns[selected],
            b_advantages[selected],
            b_values[selected],
        )
        losses.append(agent.update(batch))
```

<p class="rlql-code-caption"><strong>The clipped policy loss and the clipped value loss.</strong> Excerpt from <code>PPOAgent.update</code> in <code>PPO/ppo/agent.py</code>. The code minimizes the negative objective, so the min of the two terms becomes a max of their negatives. The same <code>clip_coef</code> switches off a value prediction's push once it has moved more than that toward its target.</p>

```python
# Policy loss
ratio = torch.exp(logprob - old_logprobs)
pg_loss1 = -advantages * ratio
pg_loss2 = -advantages * torch.clamp(
    ratio, 1.0 - self.clip_coef, 1.0 + self.clip_coef
)
policy_loss = torch.mean(torch.max(pg_loss1, pg_loss2))

# Value loss
value_clipped = old_values + (value - old_values).clamp(
    -self.clip_coef, self.clip_coef
)
vf_losses1 = (value - returns) ** 2
vf_losses2 = (value_clipped - returns) ** 2
value_loss = 0.5 * torch.mean(torch.max(vf_losses1, vf_losses2))
```

The total loss adds half the value loss and no entropy bonus, and the gradient is clipped to a norm of 0.5 before each Adam step.

## The real repository agent

The repository's CartPole agent, `best.pt`, was trained earlier with the same code, config and seed, and the recorded run reproduces it weight for weight: the recorded run's own `best.pt` is the policy saved after update 109, at step 223,232, when the 10-episode training average first reached 500.

<p class="rlql-code-caption"><strong>Recipe settings.</strong> Selected unchanged fields from <code>PPO/configs/cartpole_tuned.yaml</code>, not a complete config.</p>

```yaml
seed: 42
env_id: CartPole-v1
num_envs: 1
total_timesteps: 250000
update_iterations: 4
rollout_steps: 2048
minibatch_size: 64
learning_rate: 3e-4
gamma: 0.99
gae_lambda: 0.95
clip_coef: 0.2
ent_coef: 0.0
vf_coef: 0.5
max_grad_norm: 0.5
hidden_sizes: [64, 64]
activation: tanh
```

{% include rl/ppo-native.html %}

On the repository's two held-out ranges of 100 episodes each, `best.pt` balanced for all 500 steps in every episode with greedy pushes. Sampling its pushes, it averaged 490.9 and 482.3, with 95 of 100 episodes reaching 500 in each range.

<p class="rlql-code-caption"><strong>Fresh environment, training and evaluation.</strong> Runnable shell commands. Offline W&amp;B keeps metrics locally without uploading.</p>

```bash
git clone https://github.com/AlirezaShamsoshoara/RL-from-zero.git
cd RL-from-zero
git checkout 8b06b9000bf0e30a14da4093316b8c66f7939221
export UV_PROJECT_ENVIRONMENT="$PWD/.venv-ppo"
uv venv "$UV_PROJECT_ENVIRONMENT" --python 3.12
uv sync --locked
WANDB_MODE=offline OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 \
  uv run python -m PPO.main train --config PPO/configs/cartpole_tuned.yaml
uv run python -m PPO.utils.evaluate --config PPO/configs/cartpole_tuned.yaml \
  --checkpoint PPO/checkpoints_tuned/best.pt --episodes 100 --seed 1000 \
  --out PPO/logs/evaluation.json
```

## What these results do not show

**"The clip bounds the KL."** It does not. It switches pushes off; it sets no limit. With the clip, no update ended farther than 0.0141 from its collecting policy in these runs, but within update 116 the KL reached 0.0210, and in update 119 a quarter of the samples ended outside the band.

**"The clip alone keeps updates small."** The small learning rate and the gradient-norm clip shape every step too, and here the gradient clip rescaled most gradients. What the sweep shows is narrower: without the clip, gradient clipping alone did not keep the updates small.

**"Without the clip, PPO always fails."** One of the six runs without it ended with a perfect greedy policy. This is one task with three seeds per setting, and those runs also lose the critic's clip.

**"More passes are always better."** Ten passes learned three to four times sooner here, with the clip. Other tasks, learning rates and batch sizes can change that.

## Next: no critic at all

PPO encourages each update to stay close to the policy that collected the data with one clipped objective, and it powered the first wave of reinforcement learning from human feedback for language models: InstructGPT used PPO to fine-tune GPT-3. That setting needs a second large network, the value model, to estimate advantages. Part 6 is GRPO, which keeps PPO's clipped ratio but drops the critic: it samples a group of answers to the same prompt, scores each with a reward, and judges each score against the group's average and spread.

## References and further reading

- Schulman, Wolski, Dhariwal, Radford and Klimov, *Proximal Policy Optimization Algorithms* (2017), [arXiv:1707.06347](https://arxiv.org/abs/1707.06347).
- Schulman, Levine, Moritz, Jordan and Abbeel, *Trust Region Policy Optimization* (2015), [arXiv:1502.05477](https://arxiv.org/abs/1502.05477).
- Schulman, Moritz, Levine, Jordan and Abbeel, *High-Dimensional Continuous Control Using Generalized Advantage Estimation* (2015), [arXiv:1506.02438](https://arxiv.org/abs/1506.02438).
- Engstrom, Ilyas, Santurkar, Tsipras, Janoos, Rudolph and Madry, *Implementation Matters in Deep Policy Gradients: A Case Study on PPO and TRPO* (2020), [arXiv:2005.12729](https://arxiv.org/abs/2005.12729): how much PPO's results depend on code-level choices such as value clipping and gradient clipping.
- Ouyang et al., *Training language models to follow instructions with human feedback* (2022), [arXiv:2203.02155](https://arxiv.org/abs/2203.02155).
- Shao et al., *DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models* (2024), [arXiv:2402.03300](https://arxiv.org/abs/2402.03300), which introduced GRPO.
- **RL-from-zero**, [the PPO agent source used here, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/8b06b9000bf0e30a14da4093316b8c66f7939221/PPO/ppo/agent.py), with [the training loop](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/8b06b9000bf0e30a14da4093316b8c66f7939221/PPO/main.py).
- [Gymnasium CartPole documentation](https://gymnasium.farama.org/environments/classic_control/cart_pole/).
