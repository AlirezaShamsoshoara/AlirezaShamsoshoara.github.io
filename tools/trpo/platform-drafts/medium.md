# TRPO: how far can one update go?

![Update 24 of the recorded run: the Acrobot swinging its tip above the goal line, and the real KL to the old policy for steps of growing length along TRPO's direction and along the plain gradient, with the bound at 0.01.](../../../assets/media/rl/trpo/trpo-hero.png)

*Measure each policy update by how much it changes what the policy does, then step only as far as a trust region allows. Part 4 of [RL From Zero](https://medium.com/@a.shamsoshoara/rl-from-zero-reinforcement-learning-built-from-scratch-6f7472215597).*

[Part 3](https://medium.com/@a.shamsoshoara/a3c-from-scoring-actions-to-choosing-them-1ba75355a15c) ended with a warning. A3C's lander flew off the screen from 9 of 10 starts at step 270,007, and ten thousand steps later it landed on the pad from 8 of them. About 500 small updates had completely changed how it flew. A learning rate limits how far each update moves the weights. It says nothing about how far it moves the behavior.

TRPO, Trust Region Policy Optimization, measures every update by how differently the new policy acts, and refuses to change it by more than a fixed amount. It adds four pieces:

- **A step measured in behavior:** the KL divergence between the old and new action probabilities.
- **The natural gradient:** the direction that improves the policy most for a given change in behavior.
- **A trust region:** the longest such step that stays inside a bound, δ = 0.01.
- **A line search:** a final check of the real change before the step is kept.

Every number below comes from a training run of the repository's TRPO that I recorded for this article: every rollout, conjugate-gradient iteration, line search and saved policy. The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/trpo/) lets you step through them yourself.

## Swinging up Acrobot

Acrobot is two links hanging from a pivot, like a gymnast on a bar with a hip. A motor at the middle joint can push either way; the shoulder at the top has no motor. The goal is to swing the tip above a line one link-length over the pivot.

```text
state      cos and sin of both link angles, and both angular velocities
actions    torque -1, no torque, torque +1 at the middle joint
reward     -1 per step; 0 on the step that reaches the goal
ends       the tip above the goal line, or 500 steps
solved     an average return of at least -100
```

No single push lifts the tip over the line. The policy has to pump energy into the swing, pushing in rhythm with the motion. It is a categorical policy, like A3C's actor: three probabilities, one per torque, from a network with two layers of 64 units and 4,803 weights. A separate critic predicts the value of each state.

TRPO is synchronous. For each update it runs eight copies of Acrobot for 1,024 steps, 8,192 steps in all, then makes one carefully sized update from that batch. The recorded run made 48 updates.

## A step in the weights is not a step in behavior

How much a fixed-size weight step changes behavior depends on where the policy is. Here is a policy small enough to draw: one state, three torques, two free logits.

![The step-size lab: the trust region around a starting policy, TRPO's step and a plain gradient step, and the probabilities each produces.](media/lab.png)

*From the interactive version's lab, which runs in the browser on one state with exact advantages. It is a teaching model, not the recorded run.*

With a learning rate of 1, a plain gradient step changes an uncertain policy (all three torques at 1/3) by a KL of 0.0031, and a confident one (0.9 on one torque) by only 0.0002. A confident policy sits where the softmax is locally flat: its gradient is small, and small changes in its logits barely move its probabilities. TRPO's step changes both by a KL between 0.0066 and 0.0075.

At full size it is the same. In update 24 of the recorded run, a step along the plain gradient, as long in weight space as TRPO's step, would have changed the policy 7.6 times as much: a KL of 0.0437 against 0.0057.

## Measuring a step by how the policy acts

TRPO measures the change from the old policy to a new one with the KL divergence of their action probabilities, averaged over the states in the batch:

```text
KL = average over states of  sum over a of  pi_old(a|s) * log( pi_old(a|s) / pi_new(a|s) )
```

It is zero when the two policies act the same and grows as they act differently. A typical state from update 24: the old policy gave the three torques 0.0276, 0.2504 and 0.7220; the new one gives 0.0205, 0.2303 and 0.7492:

```text
0.0276 log(0.0276/0.0205) + 0.2504 log(0.2504/0.2303) + 0.7220 log(0.7220/0.7492) = 0.0025
```

The recipe bounds the average at δ = 0.01.

## The surrogate: improving with old data

The batch was collected by the old policy, so TRPO reweights each sampled action by how much more or less likely the new policy makes it:

```text
L(theta) = average over the batch of ( pi_theta(a|s) / pi_old(a|s) ) * A_hat
```

Â is the advantage, rescaled within the batch to mean 0 and spread 1. At the old policy every ratio is 1, so L starts at 0; making better-than-average actions more likely raises it. L is only a local predictor of the return: it still averages over the states the old policy visited. That is the reason for the trust region: maximize L, but only among policies within a KL of δ.

## Advantages at the episode boundary

The advantages come from generalized advantage estimation (GAE): each step adds its own surprise, δ_t = r_t + γV(s′_t) − V(s_t), and passes the rest back, discounted by γλ = 0.99 × 0.95 = 0.9405. Where an episode ends, the sum stops.

In update 24, one copy's tip crossed the goal line on step 105 of the rollout. The episode really ended there, so nothing is bootstrapped and the goal step's reward is 0:

```text
goal step:    A = 0 - (-11.062) = 11.062
one earlier:  delta = -1 + 0.99 x (-11.062) - (-11.324) = -0.627
              A = -0.627 + 0.9405 x 11.062 = 9.777
```

A time limit is different. In update 1, before the policy had ever reached the goal, every episode that ended hit the 500-step limit. Those episodes were cut off, not finished, so the critic's value of the final state stands in for the rest: A = −1 + 0.99 × 0.267 − 0.172 = −0.908. Preparing this article turned up a bug at exactly these boundaries in the repository's TRPO; it now matches the repository's PPO, and every number here comes from the fixed code.

## The natural gradient

TRPO approximates both sides near the old policy: L by a line along its gradient g, and the KL by a bowl, using its curvature F, the Fisher matrix. Maximizing gᵀd subject to ½ dᵀF d ≤ δ gives a step along x = F⁻¹g, the natural gradient. In all 48 updates of the recorded run, a natural-gradient step improved the surrogate more than a plain-gradient step sized to the same predicted KL, while changing the policy about half as much (median real KL 0.0049 against 0.0090).

F has 4,803 × 4,803 entries, about 23 million, and changes every update. TRPO never builds it: conjugate gradient solves the system using only products of F with a vector (in code a damped version, (F + λI)x = g). In update 24, ten iterations cut the squared residual from 1.0×10⁻³ to 2.8×10⁻⁸.

## Stepping to the edge, then checking

TRPO scales x so that, by its quadratic model, the full step lands on the bound: step = √(2δ / xᵀF x) × x. In update 24, xᵀ(F + λI)x = 0.001779, so the scale is √(0.02 / 0.001779) = 3.353.

The λI is damping, λ = 0.1, added to every Fisher product to keep conjugate gradient stable. It makes the bowl look steeper than it is, so the step comes out shorter: without damping, the model predicts a KL of 0.0055 for this step, close to the real 0.0057. Every update used about half its budget for that reason.

Last, the line search applies the step, measures the real KL and the real surrogate, and keeps it only if the KL is within δ and the surrogate did not get worse; otherwise it shrinks the step by 0.8 and tries again. In this run the full step passed on the first try in all 48 updates.

![Update 24 of the recorded run, opening on what changed, then its phases: the rollout, the advantages, the direction, the step size and the line search.](media/update.gif)

*One recorded update. The first frame is its result: how far each state's probabilities moved, against the bound on their average.*

## The bound is on the average

The bound limits the average KL over the batch, not the change at each state. In update 48, half the states moved by a KL of less than 0.0012, while the most-changed state swapped its preferred torque, from 0.665 on torque −1 to 0.691 on torque +1: a KL of 0.30. The most likely torque changed at 223 of the 8,192 states.

## All 48 updates

![All 48 updates: the KL of each step under the bound, the policy's score on 20 fixed test starts with sampled and greedy actions, and the states where the most likely torque changed.](media/training.png)

*Recorded from the run. After every update the policy was saved and flown from the same 20 test starts, once sampling its actions and once always taking the most likely one.*

Every update moved the policy by a KL between 0.0032 and 0.0069. The sampled policy improved overall, with small dips: on the test starts, from −496.1 before training to −95.8 after the last update.

Greedy play tells a different story. After a single update it already reached the goal from all 20 starts, at −112.8, because the argmax turns faint preferences into a steady rhythm. It peaked at −75.5 after update 22, and from update 32 on it reached the goal from at most 2 of the 20 starts.

![Five real flights of saved policies from one test start: sampled before training, sampled and greedy after update 24, greedy after update 40, and sampled after update 48.](../../../assets/media/rl/trpo/trpo-training.gif)

*Real flights of the recorded run's saved policies from test start 1.*

What broke is simple: from update 32 on, near the hanging start, "no torque" had become the most likely action, so the greedy policy chose it at all 500 steps and never pushed at all. Sampling the same policy still chose a torque 40 to 49% of the time there, enough to start the swing. The trust region does not prevent this, and it is not designed to: it bounds how much the action probabilities move, and an argmax can flip after a tiny change wherever two torques are nearly tied. TRPO protects the policy it trains, the one that samples its actions. In two other seeds with the same bound, the final greedy policies did not collapse, so this is one possible outcome, not the rule.

## How big should the trust region be?

![Training returns for bounds of 0.001, 0.01 and 0.1, three seeds each, the real KL of every update, and each bound's final scores.](media/sweep.png)

*Same code and recipe, three bounds, seeds 0, 1 and 2 each.*

With δ = 0.001 the median update moved the policy by a KL of only 0.0006, and the training average took 221,184 to 294,912 steps to first reach −150, against 73,728 to 98,304 at δ = 0.01. With δ = 0.1 learning was faster still, 40,960 to 65,536 steps, and the final policies scored −90.7 on average with sampled actions, against −90.3 at δ = 0.01. On Acrobot a larger trust region was simply faster. That is one easy task with three seeds per bound: it shows what δ controls, not which value is right elsewhere.

## The update in code

From the [RL-from-zero TRPO source, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/8b06b9000bf0e30a14da4093316b8c66f7939221/TRPO). Excerpts, not standalone programs.

**The Fisher-vector product and the step to the edge, excerpt from `TRPOAgent.update`.**

```python
def fisher_vector_product(vec: torch.Tensor) -> torch.Tensor:
    kl_value = self.policy.kl(obs, *old_params).mean()
    grads = torch.autograd.grad(kl_value, self.policy.parameters(), create_graph=True)
    flat_grad_kl = torch.cat([g.contiguous().view(-1) for g in grads])
    grad_vec = torch.dot(flat_grad_kl, vec)
    hvp = torch.autograd.grad(grad_vec, self.policy.parameters())
    flat_hvp = torch.cat([g.contiguous().view(-1) for g in hvp])
    return flat_hvp + self.cg_damping * vec

step_direction = _conjugate_gradient(fisher_vector_product, -loss_grad, self.cg_iters)
shs = torch.dot(step_direction, fisher_vector_product(step_direction))
step_scale = torch.sqrt((2.0 * self.max_kl) / (shs + 1e-8))
full_step = step_direction * step_scale
```

**Advantages, working backward: the loop of `TRPOAgent.compute_gae`.**

```python
for t in reversed(range(T)):
    bootstrap_mask = 1.0 - terminations[t]
    continuation_mask = 1.0 - dones[t]
    delta = rewards[t] + gamma * next_values[t] * bootstrap_mask - values[t]
    lastgaelam = delta + gamma * gae_lambda * continuation_mask * lastgaelam
    advantages[t] = lastgaelam
```

## The real repository agent

The repository's Acrobot agent is `best.pt` from the recorded run itself: the policy saved after update 30, when the 10-episode training average peaked at −96.1.

![The repository's saved TRPO policy pumping the two links until the tip swings above the goal line, three times in a row.](../../../assets/media/rl/trpo/acrobot-trpo.gif)

*The committed repository GIF: the three fastest of eight sampled episodes, so a showcase rather than a success rate.*

Flown on 100 held-out episodes with sampled actions, it averaged −109.3 with a spread of 38.8 and reached the goal every time, close to the −100 bar but not over it. Greedy, the same policy averaged −127.6 and reached the goal 91 times.

```bash
git clone https://github.com/AlirezaShamsoshoara/RL-from-zero.git
cd RL-from-zero
git checkout 8b06b9000bf0e30a14da4093316b8c66f7939221
export UV_PROJECT_ENVIRONMENT="$PWD/.venv-trpo"
uv venv "$UV_PROJECT_ENVIRONMENT" --python 3.12
uv sync --locked
WANDB_MODE=offline OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 \
  uv run python -m TRPO.main train --config TRPO/configs/acrobot.yaml
```

## What these results do not show

- **"TRPO guarantees improvement."** The code guarantees something narrower: every accepted step stays within δ on the batch it was computed from. The sampled test score still dipped between some updates.
- **"A small KL means a small change everywhere."** The bound is on the average; in update 48 one state's KL was 0.30.
- **"The greedy policy is protected too."** Only the probabilities are bounded; in this run greedy play collapsed after update 31, hanging motionless with no torque.
- **"A larger δ is better."** It was faster on Acrobot, with three seeds per value. Other tasks may punish large steps.

## Next: the same idea, without the machinery

TRPO measures each update in behavior and steps only as far as the trust region allows. It pays for that with machinery: every update runs eleven Fisher-vector products, ten for conjugate gradient and one for the scaling, then a line search, and the damping leaves about half the KL budget unused. Part 5 is PPO, which keeps the idea of staying close to the old policy but encourages it with a clipped objective and ordinary gradient steps, without a hard bound on the KL.

## References and companion material

- [Interactive TRPO companion](https://alirezashamsoshoara.github.io/blog/rl-from-zero/trpo/): the step-size lab, recorded updates, all 48 updates and the trust-region sweep.
- Schulman, Levine, Moritz, Jordan and Abbeel, *Trust Region Policy Optimization* (2015), [arXiv:1502.05477](https://arxiv.org/abs/1502.05477).
- Kakade, *A Natural Policy Gradient* (2001), Advances in Neural Information Processing Systems 14.
- Schulman, Moritz, Levine, Jordan and Abbeel, *High-Dimensional Continuous Control Using Generalized Advantage Estimation* (2015), [arXiv:1506.02438](https://arxiv.org/abs/1506.02438).
- [Pinned RL-from-zero TRPO source](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/8b06b9000bf0e30a14da4093316b8c66f7939221/TRPO/trpo/agent.py) and [Gymnasium Acrobot documentation](https://gymnasium.farama.org/environments/classic_control/acrobot/).
