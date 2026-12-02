#!/usr/bin/env python3
"""Stills and a short clip for the A3C post's Medium and Substack drafts, from the rendered figures.

Writes into the platform drafts' media folder:
  first-update.gif  update 1 of the run, opening on its effect, then collect, returns, advantages, loss, push and effect
  first-update.png  the effect phase at its natural height and 2x, for email clients that show a still
  lab.png           Figure 1 with the learned baseline selected, at 2x
  async.png         Figure 3 (pushes, the four workers, staleness, three runs) at 2x
  manifest.json     sources, sizes, hashes, timings and what each file does not show

Usage: make_platform_media.py --site <built preview> --out <media dir> --browser <chrome>
"""
import argparse
import functools
import hashlib
import http.server
import io
import json
import pathlib
import sys
import threading

from PIL import Image
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'rl-blog'))
from media_export import write_gif  # noqa: E402

PHASES = [(5, 3200), (0, 2600), (1, 2600), (2, 3000), (3, 3000), (4, 3000), (5, 4400)]
NOTE = 'Update 1 of 25,786 from the training run, recorded, shown step by step.'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--site', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--browser', required=True)
    p.add_argument('--url', default='/blog/rl-from-zero/a3c/')
    a = p.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    handler = type('Quiet', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *x: None})
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(handler, directory=str(a.site)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    heights = {}
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=a.browser)
            page = browser.new_page(viewport={'width': 1280, 'height': 1000}, device_scale_factor=2)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(f'http://127.0.0.1:{server.server_port}{a.url}', wait_until='networkidle')
            page.wait_for_function('document.documentElement.dataset.a3cReady === "true"', timeout=30000)
            update = page.locator('[data-a3c-update]')
            set_phase = lambda ph: page.evaluate('([p, n]) => window.A3CPilot.update.exportFrame(0, p, null, n)', [ph, NOTE])
            set_phase(5)
            update.screenshot(path=str(a.out / 'first-update.png'), animations='disabled')
            for ph, _ in PHASES:
                set_phase(ph); heights[ph] = round(update.bounding_box()['height'])
            update.evaluate('(el, h) => { el.style.height = h + "px"; }', max(heights.values()) + 2)
            frames = []
            for ph, _ in PHASES:
                set_phase(ph)
                frames.append(Image.open(io.BytesIO(update.screenshot(animations='disabled'))).convert('RGB'))
            update.evaluate('el => { el.style.height = ""; }')
            write_gif(frames, [ms for _, ms in PHASES], a.out / 'first-update.gif')
            lab = page.locator('[data-a3c-lab]')
            lab.locator('[data-lab-baseline] button').nth(1).click()
            lab.evaluate('el => { el.dataset.exportMode = "true"; }')
            lab.screenshot(path=str(a.out / 'lab.png'), animations='disabled')
            async_fig = page.locator('[data-a3c-async]')
            async_fig.evaluate('el => { el.dataset.exportMode = "true"; }')
            async_fig.screenshot(path=str(a.out / 'async.png'), animations='disabled')
            assert not errors, errors
            browser.close()
    finally:
        server.shutdown()
    gif = Image.open(a.out / 'first-update.gif')
    files = {
        'first-update.gif': {'size': list(gif.size), 'frames': gif.n_frames, 'duration_ms': sum(ms for _, ms in PHASES), 'phase_heights_css_px': heights,
                             'source': 'Figure 2, update 1 of the recorded run: the effect first, then its six phases',
                             'interpretation': 'One recorded update, not an animation of training. The first frame is the effect, so a still copy makes sense alone.'},
        'first-update.png': {'size': list(Image.open(a.out / 'first-update.png').size), 'source': 'the effect phase (the GIF\u2019s first frame) at its natural height and 2x'},
        'lab.png': {'size': list(Image.open(a.out / 'lab.png').size), 'source': 'Figure 1 with the learned baseline, small steps and no entropy bonus, seed 3',
                    'interpretation': 'A browser model on a one-situation problem with three choices, not LunarLander.'},
        'async.png': {'size': list(Image.open(a.out / 'async.png').size), 'source': 'Figure 3: pushes in the first 60 updates, the four workers at update 12,893, staleness over all 25,786 updates, and three same-seed runs'},
    }
    for name, info in files.items():
        info.update({'bytes': (a.out / name).stat().st_size, 'sha256': sha(a.out / name)})
    manifest = {'what': 'Media for the Medium and Substack versions of RL From Zero Part 3 (A3C), captured at device scale factor 2 from the post\u2019s own figures.',
                'files': files,
                'also_used': {'title image': 'assets/media/rl/a3c/a3c-hero.png', 'training clip': 'assets/media/rl/a3c/a3c-training.gif (and .png, its first frame)',
                              'real agent': 'assets/media/rl/a3c/lunarlander-a3c.gif (and .png)'}}
    (a.out / 'manifest.json').write_text(json.dumps(manifest, indent=1) + '\n')
    print(json.dumps({k: (v['bytes'], v['size']) for k, v in files.items()}), 'phase heights', heights)


if __name__ == '__main__':
    main()
