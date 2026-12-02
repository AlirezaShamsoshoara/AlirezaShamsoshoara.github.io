# A3C: from scoring actions to choosing them

![Four workers fly their own landers and push updates to one shared network with an actor head and a critic head; in update 1, each action's probability moved the way its average rescaled advantage asked.](../../../assets/media/rl/a3c/a3c-hero.png)

*Four landers, one shared network, and a policy that learns to act directly. Part 3 of [RL From Zero](https://ali1956283.substack.com/p/introducing-rl-from-zero).*

Last time, a network learned to drive a car up a hill.

In [Part 2](https://ali1956283.substack.com/p/dqn-when-a-table-is-not-enough), DQN learned a score for each action and then always took the best-scoring one. It only explored because we made it, with random pushes held for 20 to 60 steps. Its way of acting was a by-product of its scores.

This week the policy itself is what we learn.

The algorithm is A3C, and the task is landing on the Moon. A small lander has to slow down, steer between two flags and settle on a pad, using four actions: do nothing, fire the left engine, fire the main engine, or fire the right engine. Every number below comes from a real training run that I recorded for this post. The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/a3c/) lets you step through it.

## A network that chooses

Instead of a score per action, the network now outputs a probability per action. To act, the lander samples from those probabilities. At first they are all near 0.25, so it flails at random. As it learns, the probabilities sharpen and the same sampling becomes deliberate. Exploration is no longer bolted on; it is part of the policy.

The learning rule, the policy gradient, is simple to say: after each action, make it more likely if things went well and less likely if they went badly, in proportion to how well or badly.

## Better than what you expected

The trouble is the word "well". An untrained lander crashes almost every time: 92 of the first 100 training episodes in my run ended in a crash, and their scores averaged −180. If "well" means "positive score", every action gets pushed down, the good ones included. The math still works on average, but each update is mostly noise.

The fix is to compare against what you expected. Subtract a baseline, a guess of how good this situation usually is, and push an action up only if it did better than that. This changes nothing on average, because the probabilities always sum to 1. It just removes most of the noise.

![The policy-gradient lab: 40 learners on one situation with three noisy choices. With a learned baseline, 38 of 40 settle on the best choice.](media/lab.png)

*From the interactive lab, which runs in your browser on a tiny problem with three choices. It is not LunarLander.*

In the lab, 20 of 40 learners found the best choice without a baseline; with one, 38 did. It also shows a second safeguard. With a baseline but big steps, 17 learners got stuck on a worse choice after an early lucky streak; a bonus of 0.3 for keeping the probabilities spread out, called the entropy bonus, cut that to 6.

## The critic

For the lander, the baseline is learned by a critic: a second head on the same network that predicts how good each state is. So the network has one shared body and two heads, an actor that chooses and a critic that judges.

Each worker flies up to 20 steps, then looks back. For each step, it adds up the rewards that followed, discounted by 0.99 per step, and, unless the episode ended there, uses the critic's estimate of the state after the last step for everything beyond it. That total is the return. The advantage is how much better the return was than the critic predicted.

A real example, from update 18 of the run. The lander crashed at the edge of the screen. The recipe trains on rewards times 0.01, so the −100 crash penalty becomes −1. The critic, barely trained, expected about −0.06. So the last step's advantage was −1 minus −0.058, which is −0.942. Every step in that rollout came out negative: nothing went as well as expected.

## A twist: rescaling

This recipe then rescales each rollout's advantages so they average 0 with a spread of 1. That puts every rollout's push on the same scale, whatever the size of the rewards, which helps with LunarLander's wide range of scores. But it means each update compares the steps of one rollout with each other.

In the crash, that turned the last step's −0.942 into +1.89, the highest in its rollout: all 13 steps were bad, so the least-bad ones count as good.

It can also hide a success. The first time the lander settled on the pad, it chose "do nothing" for its last 12 steps and earned the +100 landing reward. Every advantage was large and positive. But after rescaling they average zero, and every step took the same action from the same resting state, so the push cancels out. The policy barely moved, by −0.025 percentage points. The critic did learn: its estimate for those states rose from −0.017 to 0.000.

![Update 1 of the recorded run, opening on its effect: each action's average rescaled advantage and the change in its probability, then the update's phases.](media/first-update.gif)

*One recorded update. Its first frame shows the result, per action: how its samples compared with the rollout's average, and how its probability changed.*

The very first update shows the rule working cleanly. The left engine's samples beat the rollout's average, and its probability rose by 1.35 points. The main engine's fell short, and it dropped by 1.30 points. Later updates are murkier: across the run, only about two thirds of actions moved the way their advantage asked, partly because the optimizer averages recent gradients from all four workers. Each update is a nudge; the policy is the sum of about 26,000 of them.

## Four workers, one network

In Part 2, DQN needed a replay buffer, because one lander's consecutive moments are nearly identical. A3C takes a different route: four workers fly at the same time, each with its own lander and its own copy of the network. Each flies up to 20 steps, works out its update, pushes it to the shared network, copies the latest weights back, and keeps flying.

![Pushes by worker in the order the run applied them, the four workers' flights at mid-run, how stale each push was, and three runs with the same seed.](media/async.png)

*Recorded from the run. The bottom panel shows three runs with the same code and seed.*

Because the workers take turns, each copy is slightly out of date by the time it pushes. In my run, 84% of the 25,786 pushes came exactly three updates late, nearly always one from each of the other three workers in between. And since the four landers are always in different situations, consecutive updates come from very different moments. Nothing is replayed: each experience is used once.

There is a cost. I ran the same code with the same seed three times. Only the order in which the pushes arrived differed, yet the final policies, flown without exploration, scored 175.6, −140.8 and −24.3 on the same 10 test landings.

## Watching it learn

My run saved a checkpoint every 10,000 steps instead of the recipe's usual 50,000, its only change. Each frame below is one saved network flying the same start.

![Saved checkpoints of the recorded run flying the same start, opening on the best of them, then one complete landing.](../../../assets/media/rl/a3c/a3c-training.gif)

*Greedy flights from the recorded run. The opening checkpoint is the best one on the 10 test starts, so it is a demonstration, not a benchmark.*

The lander first touched down on the pad during training at step 190,323. But the policy swings wildly between checkpoints. At step 200,016 it hovered until time ran out on all 10 test starts. At step 270,007 it flew off the screen on 9 of them. Ten thousand steps later, at 280,035, it landed on the pad from 8 starts. About 500 updates took it from flying away to landing well. The step size limits how far each update moves the network's weights, but nothing in A3C limits how much a stretch of updates can change the way the policy flies.

## The real agent

The repository keeps the best checkpoint it found, from an earlier run. Tested on 200 new landings with no filtering, it averaged 210.68, above LunarLander's bar of 200. It came to rest 192 times, 135 of them on the pad, and crashed 8 times.

![The repository's saved A3C agent slowing down, steering between the flags and settling on the pad.](../../../assets/media/rl/a3c/lunarlander-a3c.gif)

*The repository's own GIF: the three best of eight greedy landings, so a showcase rather than a success rate.*

A few honest caveats. That is one selected checkpoint from one run; my three same-seed runs show how far others can land from it. A good training curve is not a good policy: in one of the repository's earlier runs, the snapshot with the best training average, 208.84, scored only 101.75 when flown without exploration. And no single update reliably makes good actions more likely; only the average over thousands does.

## Next week

A3C learns to act directly, explores by sampling, and judges each choice against a critic. What it cannot do is limit how far the policy's behavior moves. Part 4 is TRPO, which adds one rule: each update has to keep the new policy close to the old one.

If you want to see all of this move, the [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/a3c/) has the lab, every recorded update and all the saved checkpoints. The code is on [GitHub](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/main/A3C).

Thanks for reading. See you next week.
