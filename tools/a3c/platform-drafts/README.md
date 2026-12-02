# A3C platform drafts: review and publishing guide

## What is ready

- `medium.md`: a self-contained technical article adapted for Medium.
- `substack.md`: a newsletter version with the same substance, written so the email still reads correctly when every image shows only its first frame. **Paste this file into Substack, not `medium.md`**: its links point to the Substack versions of earlier parts.
- `media/`: a short clip of update 1 and two stills from the post's figures, with `manifest.json` (sources, sizes, hashes, timings).

Review copies (`medium-review.html`, `substack-review.html` and a static-media `substack-email-review.html`) are in the private review bundle. Download one and open it in Chrome with Command-O. To rebuild them in a fresh environment:

```bash
REVIEW_ENV=$(mktemp -d /tmp/a3c-platform-review-env-XXXXXX)
uv venv "$REVIEW_ENV"
uv pip install --python "$REVIEW_ENV/bin/python" markdown pygments pyyaml playwright pillow wandb
"$REVIEW_ENV/bin/python" tools/qlearning/build_platform_previews.py \
  --drafts-dir tools/a3c/platform-drafts --out /tmp/a3c-platform-review
```

These are drafts to paste into each editor; they are not synced to either account. The blog post is the source: `_posts/2026-12-02-a3c-from-scoring-actions-to-choosing-them.md`.

## Media to upload

The image paths in the Markdown are local references. Upload the files in each editor; never publish a file path as a link.

| # | Placement | File | What it shows |
| --- | --- | --- | --- |
| 1 | Below the title | `assets/media/rl/a3c/a3c-hero.png` | Title image: four workers, the shared network, update 1's effect |
| 2 | Better than what you expected | `tools/a3c/platform-drafts/media/lab.png` | The policy-gradient lab with the learned baseline |
| 3 | One loss, one push | `tools/a3c/platform-drafts/media/first-update.gif` | Update 1, opening on its effect (still: `first-update.png`) |
| 4 | Four workers, one network | `tools/a3c/platform-drafts/media/async.png` | Pushes by worker, the four workers, staleness, three runs |
| 5 | Watching training | `assets/media/rl/a3c/a3c-training.gif` | Saved checkpoints, opening on the best one (still: `a3c-training.png`) |
| 6 | The real repository agent | `assets/media/rl/a3c/lunarlander-a3c.gif` | The repository's committed GIF (still: `lunarlander-a3c.png`) |

Every GIF is under Medium's 25 MB image limit, and each opens on a frame that makes sense alone. Keep code as code blocks, not images. Use each image's italic line in the Markdown as its caption, then delete that line from the body so it does not appear twice.

## Medium

1. New story: title and subtitle from `medium.md`, the title image directly below the title.
2. Paste the text section by section; insert each image at its place; use Medium's code block for the text, Python and shell blocks.
3. More settings, Advanced Settings, "This story was originally published elsewhere": canonical link `https://alirezashamsoshoara.github.io/blog/rl-from-zero/a3c/`.
4. Tags: Reinforcement Learning, Deep Learning, Machine Learning, Python, AI.
5. Publish after the blog post is live.

## Substack

1. New post: title, subtitle and text from `substack.md`; GIFs through the image button.
2. Preview, then send a test email to yourself.
3. Continue, tick "Schedule time to email and publish", and choose the morning you announce on LinkedIn. Substack uses your device's time zone, and its scheduler publishes and emails at the same moment.

## Order

1. The night before: merge the blog branch, wait for the GitHub Pages build to turn green, and check the live post.
2. The night before: publish on Medium with the canonical link, and schedule Substack.
3. That morning: Substack sends; post on LinkedIn with the links in the first comment.
4. Afterwards: add the Medium and Substack URLs to the blog post's front matter (`medium_url`, `substack_url`) so its footer links them.
