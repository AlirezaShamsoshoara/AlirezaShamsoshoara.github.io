# PPO platform drafts: review and publishing guide

## What is ready

- `medium.md`: a self-contained technical article adapted for Medium.
- `substack.md`: a newsletter version with the same substance, written so the email still reads correctly when every image shows only its first frame. **Paste this file into Substack, not `medium.md`**: its links point to the Substack versions of earlier parts.
- `media/`: the lab, update, training and sweep stills and the update clip, captured from the post's figures, with `manifest.json`.

The copy-friendly handoff (paste-ready Medium and Substack pages and the images ZIP) is made with the skill's `make_paste_ready.py` and shared as three separate artifacts.

These are drafts to paste into each editor; they are not synced to either account. The blog post is the source: `_posts/2026-12-31-ppo-can-a-simple-clip-do-a-trust-regions-job.md`. The code links are pinned to RL-from-zero commit `8b06b90`.

## Media to upload

| # | Placement | File | What it shows |
| --- | --- | --- | --- |
| 1 | Below the title | `assets/media/rl/ppo/ppo-hero.png` | Title image: CartPole and update 1's samples inside the clip band |
| 2 | The clip | `tools/ppo/platform-drafts/media/lab.png` | The clip lab |
| 3 | One recorded update | `tools/ppo/platform-drafts/media/update.gif` | Update 1's four passes, opening on their end (still: `update.png`) |
| 4 | All 123 updates (Medium only) | `tools/ppo/platform-drafts/media/training.png` | KL, the clip and the scores across all updates |
| 5 | Turn the clip off | `tools/ppo/platform-drafts/media/sweep.png` | The clip on and off, three seeds each |
| 6 | The real repository agent | `assets/media/rl/ppo/cartpole-ppo.gif` | The repository's committed GIF (still: `cartpole-ppo.png`) |

Every GIF is under Medium's 25 MB image limit. Keep code as code blocks, not images. Use each image's italic line in the Markdown as its caption, then delete that line from the body so it does not appear twice.

## Medium

1. New story: title and subtitle from `medium.md`, the title image directly below the title.
2. Paste the text; insert each image at its place; use Medium's code block for the text, Python and shell blocks.
3. More settings, Advanced Settings, "This story was originally published elsewhere": canonical link `https://alirezashamsoshoara.github.io/blog/rl-from-zero/ppo/`.
4. Tags: Reinforcement Learning, Deep Learning, Machine Learning, Python, AI.
5. Publish, or Schedule for later (web only, local time zone), after the blog post is live.

## Substack

1. New post: title, subtitle and text from `substack.md`; GIFs through the image button.
2. Preview, then send a test email to yourself.
3. Continue, tick "Schedule time to email and publish", and choose the morning you announce on LinkedIn.

## Order

1. The night before: merge the blog branch, wait for the GitHub Pages build to turn green, and check the live post.
2. The night before: schedule Medium with the canonical link, and schedule Substack.
3. That morning: Substack sends; post on LinkedIn, then put the links in the first comment and pin it.
4. Afterwards: add the Medium and Substack URLs to the blog post's front matter (`medium_url`, `substack_url`) so its footer links them.
