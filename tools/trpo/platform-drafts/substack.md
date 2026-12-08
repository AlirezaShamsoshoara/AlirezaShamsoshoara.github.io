# TRPO: how far can one update go?

![Update 24 of the recorded run: the Acrobot swinging its tip above the goal line, and the real KL to the old policy for steps of growing length along TRPO's direction and along the plain gradient, with the bound at 0.01.](../../../assets/media/rl/trpo/trpo-hero.png)

*A two-link pendulum, one batch of experience per update, and a limit on how much each update may change what the policy does. Part 4 of [RL From Zero](https://ali1956283.substack.com/p/introducing-rl-from-zero).*

Last time, a lander learned to land, and it showed us a problem.

In [Part 3](https://ali1956283.substack.com/p/a3c-from-scoring-actions-to-choosing), A3C's lander flew off the screen from 9 of 10 starts at one checkpoint, and ten thousand steps later it landed on the pad from 8 of them. About 500 small updates had completely changed how it flew. A learning rate limits how far each update moves the network's weights. It says nothing about how far it moves the behavior.

This week's algorithm fixes exactly that. TRPO, Trust Region Policy Optimization, measures every update by how differently the new policy would act, and refuses to change it by more than a fixed amount. Every number below comes from a real training run that I recorded for this post. The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/trpo/) lets you step through it.

## The task: swing up

Acrobot is two links hanging from a pivot, like a gymnast on a bar with a hip. A motor at the middle joint can push either way, but the shoulder has no motor. To win, the tip has to swing above a line one link-length over the pivot. Every step costs −1 until it gets there, and an episode ends after 500 steps if it never does.

No single push gets the tip over the line. The policy has to pump energy into the swing, pushing in rhythm. Like A3C's actor, it outputs three probabilities, one per torque, and samples from them.

## The same step can mean very different things

Here is the core problem, on a policy small enough to draw: one situation, three choices.

![The step-size lab: the trust region around a starting policy, TRPO's step and a plain gradient step, and the probabilities each produces.](media/lab.png)

*From the interactive lab. It runs in your browser on one situation with exact numbers; it is a teaching model, not the recorded run.*

Take the same ordinary learning step twice. When the policy is unsure, with all three choices at one third, the step changes its behavior noticeably. When it is confident, with 90% on one choice, the very same step barely changes anything, about 16 times less. The weights moved by the same rule; the behavior did not.

TRPO measures the change in behavior directly, with a number called the KL divergence: zero when the old and new policies act the same, larger the more they differ. And it sizes every step so that this number stays below a bound, here 0.01. In the lab, TRPO's step changes the unsure policy and the confident one by about the same amount.

The same is true at full size. In one update of the real run, an ordinary step of the same length would have changed the policy 7.6 times as much as TRPO's step did.

## Learning from old data, carefully

TRPO collects a batch of experience, eight copies of Acrobot for 1,024 steps each, and then improves the policy using that batch. The trick is to reweight each action by how much more or less likely the new policy makes it. That estimate is good near the old policy and gets worse the further you move away, which is why the step has to stay inside a "trust region".

Reaching the goal is a good surprise, and the numbers show it. When one copy's tip crossed the line, the critic had expected about 11 more steps of −1, so that moment scored 11 points better than expected. When an episode was cut off by the time limit instead, before the agent had ever reached the goal, the critic's guess about the final state filled in the rest.

(Preparing this post turned up a bug in exactly that boundary logic in the repository's TRPO. It is fixed now, and every number here comes from the fixed code.)

## Finding the right direction

The plain gradient points where the objective rises fastest per unit of weight change. TRPO instead uses the natural gradient: the direction that improves the policy most per unit of behavior change. In all 48 updates of the run, a natural-gradient step beat a plain-gradient step of the same predicted size, while changing the policy only about half as much.

Computing it needs a 4,803 × 4,803 matrix of curvature, about 23 million numbers that change every update. TRPO never builds it; a method called conjugate gradient finds the direction in ten passes, using only products of that matrix with a vector.

Then TRPO checks its work. It takes the step, measures the real change, and keeps it only if it stayed inside the bound and did not make things worse. In this run, every one of the 48 steps passed the check on the first try, partly because a small stabilizing term made each step change the policy only about half as much as the bound allowed.

![Update 24 of the recorded run, opening on what changed, then its phases: the rollout, the advantages, the direction, the step size and the line search.](media/update.gif)

*One recorded update. Its first frame shows the result: how far each state's probabilities moved, against the bound on their average.*

One subtlety: the bound is on the average change. In the last update, most states barely moved, but one state completely swapped which torque it preferred.

## Steady, with one surprise

![All 48 updates: the KL of each step under the bound, the policy's score on 20 fixed test starts with sampled and greedy actions, and the states where the most likely torque changed.](media/training.png)

*Recorded from the run. After every update, the policy flew the same 20 test starts, once sampling its actions and once always taking its favorite.*

Every update changed the policy by a similar, small amount. With sampled actions, the score on the 20 test starts improved overall, with small dips, from −496 before training to −96 after the last update. That is the kind of progress A3C did not have.

Here's the surprise. If you always take the policy's favorite action instead of sampling, the story changes. After just one update, that "greedy" policy already reached the goal from all 20 starts, because always picking the favorite turns faint preferences into a steady rhythm. It peaked around update 22. Then, from update 32 on, it almost never reached the goal.

What went wrong is almost funny. Near the hanging start, "no torque" had become the favorite, so the greedy policy chose it at every single step. It never pushed, and the pendulum just hung there for 500 steps. The sampling policy still pushed 40 to 49% of the time, and that was enough to get it swinging.

The trust region limits how much the probabilities move, not which action is the favorite. When two torques are nearly tied, a tiny change can flip the favorite, and that happened at hundreds of states in every update. TRPO protects the policy it trains, the one that samples. In two other seeds the greedy policy did not collapse, so this is one possible outcome, not the rule.

## How big should the limit be?

![Training returns for bounds of 0.001, 0.01 and 0.1, three seeds each, the real KL of every update, and each bound's final scores.](media/sweep.png)

*The same code and recipe with three different bounds, three seeds each.*

I trained the same recipe with a ten times smaller bound and a ten times larger one, three seeds each. The smaller bound learned about three times slower. The larger one learned faster, and on this task it did no harm: both ended at about −90 on average. That is one easy task, so it shows what the bound controls, not which value is best everywhere.

## The real agent

![The repository's saved TRPO policy pumping the two links until the tip swings above the goal line, three times in a row.](../../../assets/media/rl/trpo/acrobot-trpo.gif)

*The repository's own GIF: the three fastest of eight sampled episodes, so a showcase rather than a success rate.*

The repository keeps the policy saved after update 30 of this very run. Tested on 100 new episodes with sampled actions, it reached the goal every time and averaged −109.3, close to Acrobot's bar of −100 but not over it.

## Next week

TRPO measures every update in behavior and steps only as far as it trusts. It pays for that with machinery: curvature products, a careful scaling step and a check after every update. Part 5 is PPO, which keeps the same idea, stay close to the old policy, but encourages it with a simple clip and ordinary gradient steps instead of a hard limit.

If you want to see all of this move, the [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/trpo/) has the lab, every recorded update and the full sweep. The code is on [GitHub](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/main/TRPO).

Thanks for reading. See you next week.
