---
title: "TRPO: how far can one update go?"
date: 2026-12-07
layout: rl-article
hero_image: /assets/media/rl/trpo/trpo-hero.svg
hero_image_mobile: /assets/media/rl/trpo/trpo-hero-mobile.svg
hero_alt: "Update 24 of the recorded run. Left: the Acrobot swinging its tip above the goal line. Right: the real KL to the old policy for steps of growing length along TRPO's direction and along the plain gradient. At the length of TRPO's step the KL is 0.0057 along its direction and 0.0437 along the plain gradient; the bound is 0.01."
permalink: /blog/rl-from-zero/trpo/
medium_url: https://medium.com/@a.shamsoshoara/trpo-how-far-can-one-update-go-95f78d3f70f7
substack_url: https://ali1956283.substack.com/p/trpo-how-far-can-one-update-go
categories: [interesting-blogs, reinforcement-learning]
series: rl-from-zero
series_part: 4
tags: [rl-from-zero, trpo, interactive]
excerpt: "Measure each policy update by how much it changes what the policy does, then step only as far as a trust region allows."
card_image: /assets/media/rl/trpo/trpo-card.png
read_time: true
stylesheets:
  - /assets/css/rl/trpo.css
scripts:
  - /assets/js/rl/article-common.mjs
  - /assets/js/rl/trpo-article.mjs
series_label: "04 · TRPO"
lede: "A two-link pendulum, one batch of experience per update, and a limit on how much each update may change what the policy does."
read_time_text: "Interactive explainer · 22-minute read"
jump_links:
  - href: "#trpo-lab-title"
    label: "Try the step-size lab ↓"
  - href: "#trpo-update-title"
    label: "Step through an update ↓"
  - href: "#trpo-training-title"
    label: "Watch all 48 updates ↓"
  - href: "#follow-the-equations-into-the-code"
    label: "Read the code ↓"
footer_part_label: "Part 04 of RL From Zero"
previous_part:
  url: /blog/rl-from-zero/a3c/
  title: "A3C: from scoring actions to choosing them"
next_part:
  url: /blog/rl-from-zero/ppo/
  title: "PPO: can a simple clip do a trust region's job?"
next_teaser: "Next: what if a simple clip could do the trust region's job?"
---

[Part 3](/blog/rl-from-zero/a3c/) ended with a warning. A3C's lander flew off the screen from 9 of 10 starts at step 270,007, and ten thousand steps later it landed on the pad from 8 of them. About 500 updates, each a small step in the network's weights, had completely changed how it flew. The learning rate limits how far each update moves the weights. It says nothing about how far it moves the behavior.

TRPO, Trust Region Policy Optimization, measures every update by how differently the new policy acts, and refuses to change it by more than a fixed amount. This part builds that idea in four pieces:

- **A step measured in behavior:** the KL divergence between the old and new action probabilities.
- **The natural gradient:** the direction that improves the policy most for a given change in behavior.
- **A trust region:** the longest such step that stays inside a bound, δ = 0.01.
- **A line search:** a final check of the real change before the step is kept.

Figure 1 is a small lab that runs in your browser. Figures 2 to 4 replay real training runs of the repository's TRPO, recorded for this post: every rollout, conjugate-gradient iteration, line search and saved policy. Figure 5 is the repository's trained agent, from the same run.

## Swinging up Acrobot

Acrobot is two links hanging from a pivot, like a gymnast on a bar with a hip. A motor at the joint between the links can push either way, but the shoulder at the top has no motor. The goal is to swing the tip of the lower link above a line one link-length over the pivot.

<div class="rlql-map-matrix" role="img" aria-label="Acrobot's state, actions, rewards and episode end.">
<pre class="rlql-map-grid"><code>state      cos and sin of both link angles, and both angular velocities
actions    torque −1, no torque, torque +1 at the middle joint
reward     −1 per step; 0 on the step that reaches the goal
ends       the tip above the goal line, or 500 steps
solved     an average return of at least −100</code></pre>
</div>

No single push lifts the tip over the line. The policy has to pump energy into the swing, pushing in rhythm with the motion. It is a categorical policy, like A3C's actor: three probabilities, one per torque, from a network with two layers of 64 units and 4,803 weights. A separate critic network predicts the value of each state.

TRPO is synchronous. For each update it runs eight copies of Acrobot for 1,024 steps with the current policy, 8,192 steps in all, then makes one carefully sized update from that batch. The recorded run made 48 updates, 393,216 steps.

## A step in the weights is not a step in behavior

A3C updated its weights with Adam, scaled by a learning rate. Neither bounds how much the action probabilities change. Figure 1 shows the problem with the simplest kind of update, a plain gradient step, on a policy small enough to draw.

{% include rl/trpo-lab.html %}

With a learning rate of 1, the plain gradient step changes the uncertain policy by a KL of 0.0031, and the confident one by only 0.0002. A confident policy sits where the softmax, which turns logits into probabilities, is locally flat: its gradient is small, and small changes in its logits barely move its probabilities. TRPO's step changes all three policies by a KL between 0.0066 and 0.0075.

The same thing happens at full size. In update 24 of the recorded run, a step along the plain gradient, as long in weight space as TRPO's step, would have changed the policy 7.6 times as much: a KL of 0.0437 against 0.0057.

## Measuring a step by how the policy acts

TRPO measures the change from the old policy to a new one with the KL divergence of their action probabilities, averaged over the states in the batch:

<p class="rl-equation"><code>KL = average over states of Σ<sub>a</sub> π<sub>old</sub>(a | s) log( π<sub>old</sub>(a | s) / π<sub>new</sub>(a | s) )</code></p>

It is zero when the two policies act the same and grows as they act differently. Here is a typical state from update 24. The old policy gave the three torques 0.0276, 0.2504 and 0.7220; the new one gives 0.0205, 0.2303 and 0.7492:

<p class="rl-equation"><code>0.0276 log(0.0276 / 0.0205) + 0.2504 log(0.2504 / 0.2303) + 0.7220 log(0.7220 / 0.7492) = 0.0025</code></p>

The recipe bounds the average over the batch at δ = 0.01.

## The surrogate: improving with old data

What should the new policy maximize? The batch was collected by the old policy, so TRPO reweights each sampled action by how much more or less likely the new policy makes it:

<p class="rl-equation"><code>L(θ) = average over the batch of ( π<sub>θ</sub>(a | s) / π<sub>old</sub>(a | s) ) × Â</code></p>

Â is the advantage from Part 3, rescaled within the batch to mean 0 and spread 1. At the old policy every ratio is 1, so L starts at the average of Â, which is 0. Making better-than-average actions more likely raises it; in update 24 the accepted step raised it to 0.0058.

L is only a local predictor of the return. It reweights the actions, but it still averages over the states the old policy visited. Far from the old policy, the new one would visit other states, and L would stop predicting real improvement. That is the reason for the trust region: maximize L, but only among policies within a KL of δ of the old one.

## Advantages at the episode boundary

The advantages come from generalized advantage estimation (GAE). Each step adds its own surprise, δ<sub>t</sub>, and passes the rest back, discounted by γλ = 0.99 × 0.95 = 0.9405:

<p class="rl-equation"><code>δ<sub>t</sub> = r<sub>t</sub> + γ V(s′<sub>t</sub>) − V(s<sub>t</sub>), &nbsp; A<sub>t</sub> = δ<sub>t</sub> + γλ A<sub>t+1</sub></code></p>

Where an episode ends, the sum stops, so the next episode never leaks in. In update 24, the first copy's tip crossed the goal line on step 105 of the rollout. The episode really ended there, so nothing is bootstrapped, and the goal step's reward is 0:

<p class="rl-equation"><code>A = 0 − (−11.062) = 11.062</code></p>

The critic expected about 11 more steps of −1; reaching the goal now was 11 better than that. One step earlier:

<p class="rl-equation"><code>δ = −1 + 0.99 × (−11.062) − (−11.324) = −0.627, &nbsp; A = −0.627 + 0.9405 × 11.062 = 9.777</code></p>

A time limit is different. In update 1, before the policy had ever reached the goal, every episode that ended hit the 500-step limit. Those episodes did not finish; they were cut off, so the critic's value of the final state stands in for the rest. The critic had not been trained yet and gave it 0.267:

<p class="rl-equation"><code>A = −1 + 0.99 × 0.267 − 0.172 = −0.908</code></p>

Preparing this post turned up a bug at exactly these boundaries in the repository's TRPO. It now handles them the way the repository's PPO does, and every number here comes from the fixed code.

## The natural gradient

To find the best step inside the trust region, TRPO approximates both sides near the old policy: L by a straight line along its gradient g, and the KL by a bowl, using its curvature F, the Fisher matrix:

<p class="rl-equation"><code>maximize g<sup>T</sup>d &nbsp; subject to &nbsp; ½ d<sup>T</sup>F d ≤ δ</code></p>

The answer points along x = F<sup>−1</sup>g, the natural gradient: the direction that buys the most improvement per unit of change in behavior. In all 48 updates of the recorded run, a natural-gradient step improved the surrogate more than a plain-gradient step sized to the same predicted KL, while changing the policy about half as much: a median real KL of 0.0049 against 0.0090.

F has 4,803 × 4,803 entries, about 23 million, and changes with every update. TRPO never builds it. Conjugate gradient solves the system using only products of F with a vector, each costing about two backward passes through the network. In code it solves a damped version, (F + λI)x = g, with λ explained below. In update 24, ten iterations cut the squared residual ‖g − (F + λI)x‖² from 1.0×10⁻³ to 2.8×10⁻⁸.

## Stepping to the edge, then checking

The quadratic model predicts the KL of a step d as ½ d<sup>T</sup>F d. TRPO scales x so that, by this model, the full step lands on the bound:

<p class="rl-equation"><code>step = √( 2δ / x<sup>T</sup>F x ) × x</code></p>

The code uses the damped matrix here too. In update 24, x<sup>T</sup>(F + λI)x = 0.001779, so the scale is √(0.02 / 0.001779) = 3.353, and the predicted KL is 0.01.

The λI is damping, λ = 0.1, added to every Fisher product to keep conjugate gradient stable. It makes the bowl look steeper than it is, so the step comes out shorter: without damping, the model predicts a KL of 0.0055 for this step, close to the real 0.0057. Every update in this run used about half its budget for that reason.

Last comes the line search. TRPO applies the step, measures the real KL and the real surrogate, and keeps the step only if the KL is within δ and the surrogate did not get worse. Otherwise it shrinks the step by 0.8 and tries again, up to ten times. In this run the full step passed on the first try in all 48 updates.

{% include rl/trpo-update.html %}

Step through update 24 to see each piece with its real numbers, then switch to update 1, where the policy is still almost uniform, and to update 48, the last.

## The bound is on the average

The bound limits the average KL over the batch, not the change at each state. In update 48, half the states moved by a KL of less than 0.0012, while the most-changed state, drawn in the last phase of Figure 2, swapped its preferred torque: from 0.665 on torque −1 to 0.691 on torque +1, a KL of 0.30. The most likely torque changed at 223 of the 8,192 states.

## All 48 updates

{% include rl/trpo-training.html %}

Every update moved the policy by a KL between 0.0032 and 0.0069. Compare A3C in Part 3, whose greedy flights swung from flying away to landing well within about 500 updates. Here the sampled policy improved overall, with small dips: on the 20 fixed test starts, from −496.1 before training to −95.8 after the last update, reaching the goal from every start in every update from the fourth on, except one start after update 44.

Greedy play, always taking the most likely torque, tells a different story. After a single update it already reached the goal from all 20 starts, at −112.8, because the argmax turns faint preferences into a steady rhythm. It peaked at −75.5 after update 22. From update 32 on, it reached the goal from at most 2 of the 20 starts.

What broke is simple. From update 32 on, near the hanging start, "no torque" had become the most likely action, so the greedy policy chose it at every one of its 500 steps from test start 1 and never pushed at all; the pendulum just hung there. Sampling the same policy still chose a torque 40 to 49% of the time at that start, and that was enough to start the swing.

The trust region does not prevent this, and it is not designed to. It bounds how much the action probabilities move, and an argmax can flip after a tiny change wherever two torques are nearly tied; the bottom chart shows the most likely torque changing at hundreds of states in every update. TRPO protects the policy it trains, the one that samples its actions, which is why this recipe evaluates by sampling. In the two other seeds with the same bound, the final greedy policies did not collapse (Figure 4), so this run's collapse is one possible outcome, not the rule.

## How big should the trust region be?

{% include rl/trpo-sweep.html %}

The bound is a choice, and it sets the pace. With δ = 0.001, the median update moved the policy by a KL of only 0.0006, and the training average took 221,184 to 294,912 steps to first reach −150, against 73,728 to 98,304 at δ = 0.01. With δ = 0.1, the median KL was 0.047 and learning was faster still, 40,960 to 65,536 steps, with no harm here: the final policies scored −90.7 on average with sampled actions, against −90.3 at δ = 0.01. Only one of the 432 updates needed the line search to shrink its step.

On Acrobot, then, a larger trust region was simply faster. That is one easy task with three seeds per bound, so it shows what δ controls, not which value is right elsewhere. TRPO cannot choose δ for you; it only keeps each step within the δ you chose.

## Follow the equations into the code

The excerpts below come from the [RL-from-zero TRPO source, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/8b06b9000bf0e30a14da4093316b8c66f7939221/TRPO). They are excerpts, not standalone programs.

<p class="rlql-code-caption"><strong>The surrogate and the Fisher-vector product.</strong> Excerpt from <code>TRPOAgent.update</code> in <code>TRPO/trpo/agent.py</code>. The code minimizes <code>loss_pi</code>, which is −L.</p>

```python
def surrogate() -> Tuple[torch.Tensor, torch.Tensor]:
    log_prob = self.policy.log_prob(obs, actions)
    ratio = torch.exp(log_prob - old_log_probs)
    entropy = self.policy.entropy(obs).mean()
    loss_pi = -(ratio * advantages).mean() - self.entropy_coef * entropy
    return loss_pi, entropy

loss_pi, entropy = surrogate()
loss_grad = _flat_grad(loss_pi, self.policy.parameters(), retain_graph=True)

def fisher_vector_product(vec: torch.Tensor) -> torch.Tensor:
    kl_value = self.policy.kl(obs, *old_params).mean()
    grads = torch.autograd.grad(kl_value, self.policy.parameters(), create_graph=True)
    flat_grad_kl = torch.cat([g.contiguous().view(-1) for g in grads])
    grad_vec = torch.dot(flat_grad_kl, vec)
    hvp = torch.autograd.grad(grad_vec, self.policy.parameters())
    flat_hvp = torch.cat([g.contiguous().view(-1) for g in hvp])
    return flat_hvp + self.cg_damping * vec
```

`fisher_vector_product` never forms F. It differentiates the KL once, takes the dot product with a vector, and differentiates again: the result is F times that vector, plus the damping term.

<p class="rlql-code-caption"><strong>The step to the edge of the trust region.</strong> Excerpt from <code>TRPOAgent.update</code>, directly after the excerpt above.</p>

```python
step_direction = _conjugate_gradient(fisher_vector_product, -loss_grad, self.cg_iters)
shs = torch.dot(step_direction, fisher_vector_product(step_direction))
step_scale = torch.sqrt((2.0 * self.max_kl) / (shs + 1e-8))
full_step = step_direction * step_scale
```

<p class="rlql-code-caption"><strong>The line search.</strong> Excerpt from <code>TRPOAgent._line_search</code>.</p>

```python
step_frac = 1.0
for attempt in range(1, self.line_search_steps + 1):
    step = full_step * step_frac
    apply_step(step)
    with torch.no_grad():
        log_prob = self.policy.log_prob(obs, actions)
        ratio = torch.exp(log_prob - old_log_probs)
        entropy = self.policy.entropy(obs).mean()
        loss_pi = -(ratio * advantages).mean() - self.entropy_coef * entropy
        kl = self.policy.kl(obs, *old_params).mean()
    loss_val = float(loss_pi.item())
    kl_val = float(kl.item())
    if loss_val <= loss_before and kl_val <= self.max_kl:
        return True, kl_val, loss_val, attempt
    step_frac *= self.line_search_coef
_set_params(self.policy, prev_params)
return False, 0.0, loss_before, self.line_search_steps
```

If no attempt passes, the policy goes back to its old weights and the update changes nothing but the critic.

<p class="rlql-code-caption"><strong>Advantages, working backward.</strong> The loop of <code>TRPOAgent.compute_gae</code>, after its setup. <code>dones</code> marks any episode end, <code>terminations</code> only true ones, and <code>next_values</code> uses the final observation when a time limit ends an episode.</p>

```python
for t in reversed(range(T)):
    bootstrap_mask = 1.0 - terminations[t]
    continuation_mask = 1.0 - dones[t]
    delta = rewards[t] + gamma * next_values[t] * bootstrap_mask - values[t]
    lastgaelam = delta + gamma * gae_lambda * continuation_mask * lastgaelam
    advantages[t] = lastgaelam
```

After the policy step, the critic takes five Adam steps toward the returns, A + V(s), with a learning rate of 0.001.

## The real repository agent

The repository's Acrobot agent is `best.pt` from the recorded run itself: the policy saved after update 30, at step 245,760, when the 10-episode training average peaked at −96.1.

<p class="rlql-code-caption"><strong>Recipe settings.</strong> Selected unchanged fields from <code>TRPO/configs/acrobot.yaml</code>, not a complete config.</p>

```yaml
env_id: Acrobot-v1
num_envs: 8
total_timesteps: 400000
rollout_steps: 1024
gamma: 0.99
gae_lambda: 0.95
max_kl: 0.01
cg_iters: 10
cg_damping: 0.1
line_search_coef: 0.8
line_search_steps: 10
vf_lr: 0.001
vf_iters: 5
entropy_coef: 0.0
normalize_advantages: true
hidden_sizes: [64, 64]
activation: tanh
eval_deterministic: false
```

{% include rl/trpo-native.html %}

Flown on 100 held-out episodes with sampled actions, `best.pt` averaged −109.3 with a spread of 38.8 and reached the goal every time, close to the −100 bar but not over it. Greedy, the same policy averaged −127.6 and reached the goal 91 times. The policy after the last update averaged −99.7 with sampled actions on the same episodes.

<p class="rlql-code-caption"><strong>Fresh environment, training and a demo.</strong> Runnable shell commands. Offline W&amp;B keeps metrics locally without uploading; the demo opens a window.</p>

```bash
git clone https://github.com/AlirezaShamsoshoara/RL-from-zero.git
cd RL-from-zero
git checkout 8b06b9000bf0e30a14da4093316b8c66f7939221
export UV_PROJECT_ENVIRONMENT="$PWD/.venv-trpo"
uv venv "$UV_PROJECT_ENVIRONMENT" --python 3.12
uv sync --locked
WANDB_MODE=offline OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 \
  uv run python -m TRPO.main train --config TRPO/configs/acrobot.yaml
uv run python -m TRPO.main demo --config TRPO/configs/acrobot.yaml \
  --model_path TRPO/checkpoints_acrobot/best.pt
```

## What these results do not show

**"TRPO guarantees improvement."** Its theory promises steady improvement only under conditions this implementation approximates. What the code guarantees is narrower: every accepted step stays within δ on the batch it was computed from. The sampled test score still dipped between some updates.

**"A small KL means a small change everywhere."** The bound is on the average over states. In update 48 one state's KL was 0.30, thirty times the bound.

**"The greedy policy is protected too."** Only the probabilities are bounded. In this run, greedy play collapsed after update 31, hanging motionless with no torque, while the sampled policy kept improving.

**"A larger δ is better."** It was faster on Acrobot, with three seeds per value. Other tasks may punish large steps.

**"TRPO beats A3C."** The two parts use different tasks and no head-to-head comparison.

## Next: the same idea, without the machinery

TRPO measures each update in behavior and steps only as far as the trust region allows. It pays for that with machinery: every update runs eleven Fisher-vector products, ten for conjugate gradient and one for the scaling, then a line search, and the damping leaves about half the KL budget unused. Part 5 is PPO, which keeps the idea of staying close to the old policy but encourages it with a clipped objective and ordinary gradient steps, without a hard bound on the KL.

## References and further reading

- Schulman, Levine, Moritz, Jordan and Abbeel, **Trust Region Policy Optimization** (2015), where TRPO comes from: [arXiv:1502.05477](https://arxiv.org/abs/1502.05477).
- Kakade, **A Natural Policy Gradient** (2001), *Advances in Neural Information Processing Systems* 14, the natural gradient for policies.
- Schulman, Moritz, Levine, Jordan and Abbeel, **High-Dimensional Continuous Control Using Generalized Advantage Estimation** (2015): [arXiv:1506.02438](https://arxiv.org/abs/1506.02438).
- **RL-from-zero**, [the TRPO agent source used here, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/8b06b9000bf0e30a14da4093316b8c66f7939221/TRPO/trpo/agent.py), with [the training loop](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/8b06b9000bf0e30a14da4093316b8c66f7939221/TRPO/main.py).
- **Gymnasium**, [Acrobot environment documentation](https://gymnasium.farama.org/environments/classic_control/acrobot/), for the dynamics, rewards and episode limits.
