# A3C post tools

The tools behind RL From Zero Part 3, `_posts/2026-12-02-a3c-from-scoring-actions-to-choosing-them.md`. The browser figures load three data files in `assets/media/rl/a3c/`; everything here regenerates or checks them and the post's media.

## Record and export

Run these with a copy of the RL-from-zero repository, in a fresh uv environment from its lock (`uv sync --locked`), with `OMP_NUM_THREADS=1 MKL_NUM_THREADS=1` and `WANDB_MODE=offline`.

1. `record_training_run.py` trains with the repository's `A3C/configs/lunarlander.yaml`, changing only the checkpoint cadence (every 10,000 steps instead of 50,000), the output folder and the run name. Through `a3c_recorder.py` it records every update and episode with hooks that only read values. The post uses three runs: `--name a --level full`, then `b` and `c` with `--level light`. Put this folder and the RL-from-zero copy on `PYTHONPATH`. Asynchronous runs differ from run to run, so a new recording will not match the published numbers exactly.
2. `export_figure_data.py` reads the three runs (`run_a`, `run_b`, `run_c`), the repository's selected checkpoint and GIF (`original`) and the repository copy (`repo`), flies every saved checkpoint greedily on the 10 test starts, and writes `a3c-update-steps.json`, `a3c-async.json` and `a3c-checkpoints.json` with a summary.

## Check

- `node tools/a3c/core.test.mjs`: the browser lab's model, including arithmetic-only exp and log so every browser gives the same numbers.
- `node tools/a3c/data.test.mjs`: every recorded number the post states, checked against the data files.
- `verify_browser.py --site <preview> --html <review file> --browser <chrome> --out <json>`: behavior checks on the served preview, the packaged review file and that file in a sandboxed viewer, plus reduced motion, no JavaScript and a 390 px screen.

## Media

Build a preview first with `tools/rl-blog/build_review_preview.py --post <draft> --out <dir>`, and package a review file with `tools/rl-blog/package_review.py`.

- `make_title_image.py`: the title image, SVG and 2x PNG, from the recorded data.
- `export_media.py`: Figures 2 and 4 as 2x posters, GIFs, WebM and MP4.
- `make_platform_media.py`: the stills and the clip for the Medium and Substack drafts in `platform-drafts/`.
