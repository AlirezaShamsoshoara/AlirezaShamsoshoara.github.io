# PPO post tools

The tools behind RL From Zero Part 5, `_posts/2026-12-31-ppo-can-a-simple-clip-do-a-trust-regions-job.md`. The browser figures load three data files in `assets/media/rl/ppo/`; everything here regenerates or checks them and the post's media.

## Record and export

Run these with a copy of the RL-from-zero repository at the pinned revision, in a fresh uv environment from its lock (`uv sync --locked`), with `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1` and `WANDB_MODE=offline`.

1. `ppo_recorder.py` runs the repository's own `PPO.main.train` with `PPO/configs/cartpole_tuned.yaml`, changing only the output folders and run name (and, for the sweep, `clip_coef`, `update_iterations` and `seed` through `--set`). Its hooks only read: they copy arrays, run extra forward passes under `torch.no_grad`, and keep the minibatch orders and gradient norms the training code already computes; they draw no random numbers. A recorded run matches an unrecorded one tensor for tensor on the same machine. `--level full` keeps every rollout and every sample's ratio after every minibatch step; `--level light` keeps the scalars and the per-update policy snapshots. The post uses one full run (seed 42, clip 0.2, 4 passes) and eleven light runs: clip 0.2 or off (`clip_coef=1000000000`), 4 or 10 passes, seeds 42, 0 and 1.
2. `export_figure_data.py` reads the full run and the sweep folders (named `clip<eps|off>_e<passes>_s<seed>`), flies every saved policy from 20 fixed test starts with sampled and greedy pushes, evaluates the repository agent and each sweep run's final policy on 100 held-out episodes, and writes `ppo-update-steps.json`, `ppo-timeline.json` and `ppo-sweep.json`.
3. `evaluate_sweep_snapshots.py` flies every saved policy of every run from 10 fixed test starts, for the LinkedIn video, which shows two runs learning side by side.

## Check

- `node tools/ppo/core.test.mjs`: the browser lab's model against finite differences, its stop points and the lab numbers the post quotes.
- `node tools/ppo/data.test.mjs`: every recorded number the post states, checked against the data files.
- `verify_browser.py --site <preview> --html <review file> --out <json>`: behavior checks on the served preview, the packaged review file and that file in a sandboxed viewer, plus reduced motion, no JavaScript and a 390 px screen.

## Media

Build a preview first with `tools/rl-blog/build_review_preview.py --post <draft> --out <dir>`, and package a review file with `tools/rl-blog/package_review.py`.

- `make_title_image.py`: the title image (SVG and 2x PNG) and its stacked phone version, from the recorded data.
- `export_media.py`: Figures 2 and 3 as 2x posters, GIFs, WebM and MP4, and with `--platform-out` the stills and clip for the Medium and Substack drafts in `platform-drafts/`. It refuses to overwrite a figure's data file with clip metadata.
- The card image for the blog's list pages comes from `tools/rl-blog/make_card_images.py`.
