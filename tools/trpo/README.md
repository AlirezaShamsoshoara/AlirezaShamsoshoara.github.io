# TRPO post tools

The tools behind RL From Zero Part 4, `_posts/2026-12-07-trpo-how-far-can-one-update-go.md`. The browser figures load three data files in `assets/media/rl/trpo/`; everything here regenerates or checks them and the post's media.

## Record and export

Run these with a copy of the RL-from-zero repository that includes the TRPO episode-boundary fix, in a fresh uv environment from its lock (`uv sync --locked`), with `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1` and `WANDB_MODE=offline`.

1. `trpo_recorder.py` runs the repository's own `TRPO.main.train` with `TRPO/configs/acrobot.yaml`, changing only the output folders and run name (and, for the sweep, `max_kl` and `seed`). Its hooks only read values, draw no random numbers and restore the policy bit for bit after probing other parameters, so a recorded run matches an unrecorded one tensor for tensor on the same machine. `--level full` keeps every rollout and update; `--level light` keeps the scalars and the per-update policy snapshots. The post uses one full run (seed 0, `max_kl` 0.01) and eight light runs: `max_kl` 0.001, 0.01 and 0.1 with seeds 0, 1 and 2.
2. `export_figure_data.py` reads the full run and the sweep folders (named `kl<delta>_s<seed>`), flies every per-update snapshot from 20 fixed test starts with sampled and greedy actions, evaluates each sweep run's final policy on 100 held-out episodes, and writes `trpo-update-steps.json`, `trpo-timeline.json` and `trpo-sweep.json` with a summary.
3. `evaluate_checkpoints.py` evaluates saved checkpoints on held-out seeds, sampled and greedy; it produced the 100-episode numbers for the repository agent.

## Check

- `node tools/trpo/core.test.mjs`: the browser lab's model against finite differences, the trust-region step and the Acrobot geometry.
- `node tools/trpo/data.test.mjs`: every recorded number the post states, checked against the data files.
- `verify_browser.py --site <preview> --html <review file> --out <json>`: behavior checks on the served preview, the packaged review file and that file in a sandboxed viewer, plus reduced motion, no JavaScript and a 390 px screen.

## Media

Build a preview first with `tools/rl-blog/build_review_preview.py --post <draft> --out <dir>`, and package a review file with `tools/rl-blog/package_review.py`.

- `make_title_image.py`: the title image (SVG and 2x PNG) and its stacked phone version, from the recorded data.
- `export_media.py`: Figures 2 and 3 as 2x posters, GIFs, WebM and MP4, and with `--platform-out` the stills and clip for the Medium and Substack drafts in `platform-drafts/`. It refuses to overwrite a figure's data file with clip metadata.
- The card image for the blog's list pages comes from `tools/rl-blog/make_card_images.py`.
