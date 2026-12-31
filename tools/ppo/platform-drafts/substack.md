# PPO: can a simple clip do a trust region's job?

![Left: CartPole late in training, in update 119 of the recorded run. Right: update 1, the probability ratio of 600 randomly drawn samples after its four passes, against their advantage, with the clip band from 0.8 to 1.2.](../../../assets/media/rl/ppo/ppo-hero.png)

*A cart, a pole, and one line of code that switches a sample's push off once it has moved far enough. Part 5 of [RL From Zero](https://ali1956283.substack.com/p/introducing-rl-from-zero).*

Last time, TRPO kept every update small by measuring it in behavior and refusing to change the policy too much. It worked, but it took a lot of machinery.

This week's algorithm keeps the idea and throws away the machinery. PPO, Proximal Policy Optimization, is one of the most widely used reinforcement learning algorithms, and it powered the first wave of language models trained from human feedback. The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/ppo/) lets you step through a real training run yourself; everything below comes from that recording, and from [Part 4](https://ali1956283.substack.com/p/trpo-how-far-can-one-update-go) if you missed it.

## The task: keep the pole up

CartPole is a cart on a track with a pole hinged on top. Each step, the policy pushes the cart left or right, and it earns a point for every step the pole stays up. The episode ends when the pole tilts past 12 degrees, or after 500 steps.

## The temptation

PPO collects a batch of experience, 2,048 steps, and then learns from it. Experience is expensive, so it is tempting to learn from the same batch again and again: PPO makes four passes over it, 128 small gradient steps in all.

The problem is that the batch keeps saying the same thing on every pass: more of the good moves, less of the bad ones. It keeps saying it long after the policy has changed and the batch no longer describes it. Nothing says stop.

## The clip

PPO's answer is one line of code. For every sample in the batch, it tracks how much more or less likely the policy now makes that action, its probability ratio. Once that ratio has moved 20% in the direction the sample wants, the sample stops pushing.

![The clip lab: the probability of pushing right after each pass, with plain and clipped steps, and where each push stops.](media/lab.png)

*From the interactive lab: one state, two pushes, exact numbers. A teaching model, not the recorded run.*

In the lab, plain gradient steps keep pushing: after 10 passes the good move's probability climbs from 50% to 76%. With the clip, the pushing stops at about 62%.

## Watching it work

![Update 1 of the recorded run, its four passes step by step: every drawn sample's probability ratio against its advantage, inside the clip band.](media/update.gif)

*Each dot is one sample from a real update. Ochre dots are samples the clip switched off.*

Here is the first real update of the run, pass by pass. The dots spread out as the policy changes, and the ochre ones are samples whose push the clip switched off.

Two surprises. First, the clip is not a wall: by the end of the update, about one sample in eight had moved outside the 20% band anyway. One of them moved in the opposite direction from its own push: every sample shares the same network, and the others pulled it along. Second, the clip rarely fires. In a typical update it switched off fewer than 2 samples in 100.

## So does it matter? Turn it off

![The same recipe with the clip on and off, at 4 and 10 passes per update, three seeds each.](media/sweep.png)

*The same code and recipe; only the clip and the number of passes change.*

I trained the same recipe with the clip on and off, three seeds each. With the clip, every update stayed in the same range as TRPO's bound from last week, and every final agent balanced the pole in at least 99 of 100 test episodes. Without it, the updates were 50 to 160 times bigger, and most of the final agents fell apart: one of them let the pole tip over after 13 steps.

The clip barely seems to do anything, and yet it holds everything together.

## The real agent

![The repository's saved PPO policy keeping the pole upright by nudging the cart left and right.](../../../assets/media/rl/ppo/cartpole-ppo.gif)

*The repository's own GIF, from the run in this post: three of eight episodes, all of which lasted the full 500 steps.*

The repository's agent was trained earlier with the same code and seed, and this run reproduces it weight for weight: it is the policy saved after update 109. Tested on 200 new episodes, always taking its more likely push, it balanced the pole for all 500 steps every time.

## Next week

PPO needs a second network, the critic, to judge each action, and for a large language model that critic is a second large model. Part 6 is GRPO, the algorithm DeepSeek used to train its reasoning models: it keeps PPO's clip but drops the critic, and scores each answer against the other answers to the same question.

The [interactive version](https://alirezashamsoshoara.github.io/blog/rl-from-zero/ppo/) has the lab, every recorded update and the clip-off runs, and the code is on [GitHub](https://github.com/AlirezaShamsoshoara/RL-from-zero/tree/main/PPO).

Thanks for reading. See you next week.
