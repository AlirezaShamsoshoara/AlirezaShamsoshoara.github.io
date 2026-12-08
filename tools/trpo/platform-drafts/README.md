# TRPO platform drafts: review and publishing guide

## What is ready

- `medium.md`: a self-contained technical article adapted for Medium.
- `substack.md`: a newsletter version with the same substance, written so the email still reads correctly when every image shows only its first frame. **Paste this file into Substack, not `medium.md`**: its links point to the Substack versions of earlier parts.
- `media/`: the lab, update, training and sweep stills and the update clip, captured from the post's figures, with `manifest.json`.

The copy-friendly handoff (paste-ready Medium and Substack pages and the images ZIP) is made with the skill's `make_paste_ready.py` and shared as three separate artifacts.

These are drafts to paste into each editor; they are not synced to either account. The blog post is the source: `_drafts/trpo-how-far-can-one-update-go.md`, moved to `_posts/` when it is published.

The code links are pinned to RL-from-zero commit `8b06b90`, the merge of the TRPO episode-boundary fix that every number in the post comes from.

## Media to upload

| # | Placement | File | What it shows |
| --- | --- | --- | --- |
| 1 | Below the title | `assets/media/rl/trpo/trpo-hero.png` | Title image: the Acrobot at the goal and update 24's KL along two directions |
| 2 | A step in the weights is not a step in behavior | `tools/trpo/platform-drafts/media/lab.png` | The step-size lab |
| 3 | Stepping to the edge, then checking | `tools/trpo/platform-drafts/media/update.gif` | Update 24, opening on its effect (still: `update.png`) |
| 4 | All 48 updates | `tools/trpo/platform-drafts/media/training.png` | KL, scores and flips across all updates |
| 5 | All 48 updates (Medium only) | `assets/media/rl/trpo/trpo-training.gif` | Five real flights, sampled and greedy (still: `trpo-training.png`) |
| 6 | How big should the trust region be? | `tools/trpo/platform-drafts/media/sweep.png` | Three bounds, three seeds each |
| 7 | The real repository agent | `assets/media/rl/trpo/acrobot-trpo.gif` | The repository's committed GIF (still: `acrobot-trpo.png`) |

Every GIF is under Medium's 25 MB image limit. Keep code as code blocks, not images. Use each image's italic line in the Markdown as its caption, then delete that line from the body so it does not appear twice.

## Medium

1. New story: title and subtitle from `medium.md`, the title image directly below the title.
2. Paste the text; insert each image at its place; use Medium's code block for the text, Python and shell blocks.
3. More settings, Advanced Settings, "This story was originally published elsewhere": canonical link `https://alirezashamsoshoara.github.io/blog/rl-from-zero/trpo/`.
4. Tags: Reinforcement Learning, Deep Learning, Machine Learning, Python, AI.
5. Publish, or Schedule for later (web only, local time zone, published within five minutes of the time), after the blog post is live.

## Substack

1. New post: title, subtitle and text from `substack.md`; GIFs through the image button.
2. Preview, then send a test email to yourself.
3. Continue, tick "Schedule time to email and publish", and choose the morning you announce on LinkedIn. Substack uses your device's time zone, and its scheduler publishes and emails at the same moment.

## Order

1. The night before: merge the blog branch, wait for the GitHub Pages build to turn green, and check the live post.
2. The night before: schedule Medium with the canonical link, and schedule Substack.
3. That morning: Substack sends; post on LinkedIn, then put the links in the first comment and pin it.
4. Afterwards: add the Medium and Substack URLs to the blog post's front matter (`medium_url`, `substack_url`) so its footer links them.
