# PPO: can a simple clip do a trust region's job?

![Left: CartPole late in training, in update 119 of the recorded run. Right: update 1, the probability ratio of 600 randomly drawn samples after its four passes, against their advantage, with the clip band from 0.8 to 1.2.](../../../assets/media/rl/ppo/ppo-hero.png)

*Reuse each batch for several passes of ordinary gradient steps, and switch off a sample's push once its probability has moved far enough. Part 5 of [RL From Zero](https://medium.com/@a.shamsoshoara/rl-from-zero-reinforcement-learning-built-from-scratch-6f7472215597).*

[Part 4](https://medium.com/@a.shamsoshoara/trpo-how-far-can-one-update-go-95f78d3f70f7) ended with a question. TRPO measured every update by how much it changed what the policy does, the KL divergence between the old and new action probabilities, and kept it inside a bound. It paid for that with machinery: eleven Fisher-vector products per update, conjugate gradient and a line search. What if a simple clip could do the trust region's job?

PPO, Proximal Policy Optimization, keeps TRPO's goal and drops the machinery:

- **Several passes over each batch** with ordinary gradient steps, in small minibatches.
- **A clipped objective:** once a sample's probability ratio has moved far enough in the direction its advantage wants, that sample stops pushing.
- **One network** with two heads, the policy and its critic, trained together.

Every number below comes from a training run of the repository's PPO that I recorded for this article; the recording matches an unrecorded run checkpoint for checkpoint, and it reproduces the repository's own agent weight for weight. The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/ppo/) lets you step through it yourself.

## Balancing CartPole

CartPole is a cart on a track with a pole hinged on top. Each step, the policy pushes the cart left or right.

```text
state      cart position and velocity, pole angle and angular velocity
actions    push left, push right
reward     +1 for every step, including the last
ends       the pole tilts past 12 degrees or the cart leaves the track, or 500 steps
solved     an average return of at least 475
```

The network has 4,675 parameters: two shared layers of 64 units, then the policy's two action scores and the critic's value. The recipe collects 2,048 steps, then makes 4 passes over that batch in shuffled minibatches of 64, which is 128 gradient steps per update with Adam at a learning rate of 3×10⁻⁴. Over 250,000 steps that is 123 updates.

## Reusing a batch, and why it goes wrong

PPO starts from TRPO's surrogate. Each sampled action is reweighted by how much more or less likely the new policy makes it, its probability ratio:

```text
r = pi_theta(a | s) / pi_old(a | s),   L(theta) = average over the batch of r * A_hat
```

TRPO took one bounded step on L. Taking many gradient steps instead is tempting, because the batch is already paid for. But L keeps saying the same thing on every pass, more of the good actions and less of the bad ones, while the batch describes the old policy less and less. Nothing in L says stop.

## The clip: stop pushing, not stop moving

PPO replaces each sample's term with the smaller of two values:

```text
L_clip(theta) = average over the batch of min( r * A_hat, clip(r, 1 - eps, 1 + eps) * A_hat ),   eps = 0.2
```

For a good action the term grows with r until r = 1.2 and then goes flat: no gradient, no more push. For a bad action the push stops once r falls below 0.8. In the other direction the min keeps the unclipped term, so a sample that moved the wrong way is always pulled back. The clip removes the incentive to move further. It does not forbid moving.

![The clip lab: the probability of pushing right after each pass, with plain and clipped steps, and where each push stops.](media/lab.png)

*From the interactive version's lab, a one-state teaching model with exact gradients, not the recorded run.*

From an uncertain policy, with a step size of 0.25 and 10 passes, plain steps raise the probability of pushing right to 0.757, a KL of 0.154. With the clip, both pushes switch off after 4 passes, at 0.621 and a KL of 0.030. Leaning wrong, at 20% right, the push on the right action stops at 0.24 while the push away from left keeps going until 0.36, so after 30 passes the right action's ratio is 1.81, far outside the band. And a confident policy's likely action can never reach a ratio of 1.2: at 90%, 1.2 × 0.9 is more than 1.

## One recorded update, pass by pass

In update 1 the policy is still nearly random, and its 2,048 steps hold 100 short episodes. The first ends on step 19, when the pole tips past 12 degrees; that is a real end, so nothing is bootstrapped:

```text
last step:        A = 1 - (-0.0207) = 1.0207
one step earlier: delta = 1 + 0.99 x (-0.0207) - (-0.0083) = 0.9878
                  A = 0.9878 + 0.9405 x 1.0207 = 1.9478
```

Then the four passes. At the very first minibatch every ratio is 1, so PPO starts with an ordinary policy gradient step. The clip switched off 0.8% of the samples in pass 1, then 10.0%, 8.0% and 5.7%. The KL to the collecting policy was 0.0104 after the first pass and 0.0086 after the last.

![Update 1 of the recorded run, its four passes step by step: every drawn sample's probability ratio against its advantage, inside the clip band from 0.8 to 1.2.](media/update.gif)

*600 randomly drawn samples of update 1. Ochre: the clip switched the sample's push off in that pass.*

The clip is not a wall. At the end of update 1, 261 samples, 12.7%, had ratios outside the band, and for 142 of them the clip never switched anything off. Sample 1,116's raw advantage, +1.15, was below the batch average, so its rescaled advantage was negative and its own push lowered the probability of the action it took; the clip never switched that push off. That probability still rose from 0.423 to 0.575, a ratio of 1.36, because other samples' pushes move the same shared weights.

The critic gets the same clip, in return units: each prediction's own push switches off once it has moved 0.2. Its targets averaged about 8 in update 1, and by update 119 they averaged 56 while the predictions averaged only 48.

## All 123 updates

![All 123 updates: the KL of each update against TRPO's bound, what the clip did, and the scores on 20 fixed test starts.](media/training.png)

*Recorded from the run. After every update the policy flew the same 20 test starts, sampling its pushes and taking the more likely one.*

The median update ended 0.0037 from the policy that collected its data, and only 5 of 123 ended above 0.01, the bound TRPO used in Part 4. The clip itself rarely fired: averaged over the passes it switched off a median of 1.4% of the samples. And something else shapes the steps: the gradient-norm clip at 0.5 rescaled 77% of all minibatch gradients before Adam used them. Greedy play first balanced for all 500 steps from every test start after update 38, though not steadily.

## Turn the clip off

![The same recipe with the clip on and off, at 4 and 10 passes per update, three seeds each: training returns, the KL of every update, and each run's final policy.](media/sweep.png)

*Same code and recipe; only the clip and the number of passes change. In this code one setting clips both the policy and the critic.*

With the clip, the median update ended 0.0033 to 0.0037 from its collecting policy, no update in 738 ended farther than 0.0141, and every final greedy policy balanced in at least 99 of 100 held-out episodes. Ten passes learned three to four times sooner than four.

Without it, the median update moved the policy by a KL of 0.19 to 0.59, 50 to 160 times as far, even though the gradient-norm clip rescaled every minibatch gradient in a typical update. One final greedy policy still balanced in all 100 episodes; the other five averaged between 12.8 and 396.7.

## The update in code

From the [RL-from-zero PPO source, pinned to one revision](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/8b06b9000bf0e30a14da4093316b8c66f7939221/PPO). The code minimizes the negative objective, so the min becomes a max of negatives.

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

## The real repository agent

![The repository's saved PPO policy keeping the pole upright by nudging the cart left and right.](../../../assets/media/rl/ppo/cartpole-ppo.gif)

*The committed repository GIF: three of eight greedy episodes, all of which lasted the full 500 steps.*

The repository's agent, `best.pt`, was trained earlier with the same code, config and seed; the recorded run reproduces it weight for weight, as the policy after update 109. On 200 held-out episodes it balanced for all 500 steps every time with greedy pushes; sampling its pushes, it averaged 490.9 and 482.3 on the two ranges of 100.

```bash
git clone https://github.com/AlirezaShamsoshoara/RL-from-zero.git
cd RL-from-zero
git checkout 8b06b9000bf0e30a14da4093316b8c66f7939221
export UV_PROJECT_ENVIRONMENT="$PWD/.venv-ppo"
uv venv "$UV_PROJECT_ENVIRONMENT" --python 3.12
uv sync --locked
WANDB_MODE=offline OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 \
  uv run python -m PPO.main train --config PPO/configs/cartpole_tuned.yaml
```

## What these results do not show

- **"The clip bounds the KL."** It switches pushes off; it sets no limit. Within update 116 the KL reached 0.0210, and in update 119 a quarter of the samples ended outside the band.
- **"The clip alone keeps updates small."** The learning rate and the gradient-norm clip shape every step too. Without the clip, though, gradient clipping alone did not hold.
- **"Without the clip, PPO always fails."** One of six such runs ended with a perfect greedy policy. This is one task, three seeds per setting.

## Next: no critic at all

PPO powered the first wave of reinforcement learning from human feedback for language models: InstructGPT used it to fine-tune GPT-3. That setting needs a second large network, the value model. Part 6 is GRPO, which keeps PPO's clipped ratio but drops the critic: it samples a group of answers to the same prompt, scores each with a reward, and judges each score against the group's average and spread.

## References and companion material

- [Interactive PPO companion](https://alirezashamsoshoara.github.io/blog/rl-from-zero/ppo/): the clip lab, recorded updates, all 123 updates and the clip on and off.
- Schulman, Wolski, Dhariwal, Radford and Klimov, *Proximal Policy Optimization Algorithms* (2017), [arXiv:1707.06347](https://arxiv.org/abs/1707.06347).
- Engstrom et al., *Implementation Matters in Deep Policy Gradients: A Case Study on PPO and TRPO* (2020), [arXiv:2005.12729](https://arxiv.org/abs/2005.12729).
- Ouyang et al., *Training language models to follow instructions with human feedback* (2022), [arXiv:2203.02155](https://arxiv.org/abs/2203.02155).
- Shao et al., *DeepSeekMath* (2024), [arXiv:2402.03300](https://arxiv.org/abs/2402.03300), which introduced GRPO.
- [Pinned RL-from-zero PPO source](https://github.com/AlirezaShamsoshoara/RL-from-zero/blob/8b06b9000bf0e30a14da4093316b8c66f7939221/PPO/ppo/agent.py) and [Gymnasium CartPole documentation](https://gymnasium.farama.org/environments/classic_control/cart_pole/).
