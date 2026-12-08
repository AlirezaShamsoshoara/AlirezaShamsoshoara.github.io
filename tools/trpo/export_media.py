#!/usr/bin/env python3
"""Export portable media for the TRPO post from its rendered figures.

Captures, at device scale factor 2 from a built preview:
  trpo-update.png              2x poster: update 24, its line-search phase
  trpo-update.gif/.webm/.mp4   edited highlights: update 24 phase by phase, then update 48's most-changed
                               state and update 1's time-limit advantage
  trpo-training.png            2x poster: the whole of Figure 3 after update 24
  trpo-training.gif/.webm/.mp4 five real flights from Figure 3: sampled before training, sampled and greedy
                               after update 24, greedy after update 40, sampled after update 48
  trpo-update.json, trpo-training.json  what each file is, its inputs, sizes and timings
With --platform-out it also writes the stills for the Medium and Substack drafts: lab.png, update.gif and
update.png (update 24, opening on its effect), training.png, sweep.png and a manifest.
Videos are 50 fps with the same holds as the GIF.

Usage: export_media.py --site <preview dir> --out <media dir> [--platform-out <dir>] [--url /blog/rl-from-zero/trpo/]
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
from media_export import probe, write_gif, write_videos  # noqa: E402

UPDATE_SCHEDULE = [  # (featured update index, phase, hold ms, note)
    (1, 0, 4400, 'Update 24 of 48, recorded: the rollout'), (1, 1, 6000, 'Update 24: advantages'), (1, 2, 6000, 'Update 24: the natural-gradient direction'),
    (1, 3, 6400, 'Update 24: the step size'), (1, 4, 6400, 'Update 24: the line search'), (1, 5, 6400, 'Update 24: what changed'),
    (2, 5, 5600, 'Update 48: the most-changed state swapped its preferred torque'), (0, 1, 5600, 'Update 1: a time limit is bootstrapped'),
]
FLIGHTS = [  # (snapshot index, mode, start index, note)
    (0, 'sampled', 0, 'Before training, sampled: random swinging'),
    (24, 'sampled', 0, 'After update 24, sampled actions'),
    (24, 'greedy', 0, 'After update 24, greedy: always the most likely torque'),
    (40, 'greedy', 0, 'After update 40, greedy: no torque at every step, so it never swings'),
    (48, 'sampled', 0, 'After update 48, sampled actions'),
]


def guard(path):
    """Never overwrite a figure's data file: clip metadata and figure data must not share a name."""
    if path.exists():
        try:
            if 'schema' in json.loads(path.read_text()):
                raise SystemExit(f'{path} holds figure data; refusing to overwrite it with clip metadata')
        except json.JSONDecodeError:
            pass


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def describe(path, extra):
    return {'path': f'assets/media/rl/trpo/{path.name}', 'bytes': path.stat().st_size, 'sha256': sha(path), **extra}


def shot(locator):
    return Image.open(io.BytesIO(locator.screenshot(animations='disabled'))).convert('RGB')


def pad_to(frames):
    w = max(f.width for f in frames); h = max(f.height for f in frames)
    out = []
    for f in frames:
        c = Image.new('RGB', (w, h), 'white'); c.paste(f, (0, 0)); out.append(c)
    return out


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--site', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--platform-out', type=pathlib.Path)
    p.add_argument('--url', default='/blog/rl-from-zero/trpo/')
    a = p.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    handler = type('Quiet', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *x: None})
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(handler, directory=str(a.site)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    platform = {}
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page(viewport={'width': 1280, 'height': 1000}, device_scale_factor=2)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(f'http://127.0.0.1:{server.server_port}{a.url}', wait_until='networkidle')
            page.wait_for_function('document.documentElement.dataset.trpoReady === "true"', timeout=30000)
            update = page.locator('[data-trpo-update]')
            frame = lambda i, ph, note='': page.evaluate('([i, p, n]) => window.TRPOPilot.update.exportFrame(i, p, n)', [i, ph, note])
            frame(1, 4)
            shot(update).save(a.out / 'trpo-update.png', optimize=True)
            frames, durations, schedule = [], [], []
            for i, ph, ms, note in UPDATE_SCHEDULE:
                frame(i, ph, note); frames.append(shot(update)); durations.append(ms)
                schedule.append({'update': [1, 24, 48][i], 'phase': ph + 1, 'hold_ms': ms, 'note': note})
            frames = pad_to(frames)
            write_gif(frames, durations, a.out / 'trpo-update.gif')
            write_videos(frames, durations, str(a.out / 'trpo-update'), a.out / 'frames-update')
            training = page.locator('[data-trpo-training]')
            api = 'window.TRPOPilot.training'
            page.evaluate(f'{api}.exportFrame(24, 0, "sampled")')
            shot(training).save(a.out / 'trpo-training.png', optimize=True)
            side = page.locator('[data-trpo-training] .rltr-training-side')
            frames2, durations2, flights = [], [], []
            for idx, mode, start, note in FLIGHTS:
                n = page.evaluate(f'([i, s, m]) => {api}.pathLength(i, s, m)', [idx, start, mode])
                stride = 4 if n > 200 else 2   # long failing flights at a faster pace, so the clip stays short
                ks = list(range(0, n - 1, stride)) + [n - 1]
                for j, k in enumerate(ks):
                    page.evaluate(f'([i, s, m, k, note]) => {api}.exportFrame(i, s, m, k, note)', [idx, start, mode, k, note])
                    frames2.append(shot(side)); durations2.append(1600 if j == len(ks) - 1 else 40)
                flights.append({'update': idx, 'mode': mode, 'start': start + 1, 'steps': n - 1, 'note': note})
            frames2 = pad_to(frames2)
            write_gif(frames2, durations2, a.out / 'trpo-training.gif')
            write_videos(frames2, durations2, str(a.out / 'trpo-training'), a.out / 'frames-training')
            if a.platform_out:
                a.platform_out.mkdir(parents=True, exist_ok=True)
                lab = page.locator('[data-trpo-lab]'); lab.evaluate('el => { el.dataset.exportMode = "true"; }')
                lab.screenshot(path=str(a.platform_out / 'lab.png'), animations='disabled')
                page.evaluate(f'{api}.exportFrame(24, 0, "sampled")')
                training.screenshot(path=str(a.platform_out / 'training.png'), animations='disabled')
                sw = page.locator('[data-trpo-sweep]'); sw.evaluate('el => { el.dataset.exportMode = "true"; }')
                sw.screenshot(path=str(a.platform_out / 'sweep.png'), animations='disabled')
                pf = []
                for ph, ms in ((5, 3200), (0, 2600), (1, 2600), (2, 3000), (3, 3000), (4, 3000), (5, 4400)):
                    frame(1, ph, 'Update 24 of 48, recorded, step by step'); pf.append(shot(update))
                pf = pad_to(pf)
                frame(1, 5, 'Update 24 of 48, recorded, step by step'); shot(update).save(a.platform_out / 'update.png', optimize=True)
                write_gif(pf, [3200, 2600, 2600, 3000, 3000, 3000, 4400], a.platform_out / 'update.gif')
                platform = {name: {'bytes': (a.platform_out / name).stat().st_size, 'sha256': sha(a.platform_out / name), 'size': list(Image.open(a.platform_out / name).size)}
                            for name in ('lab.png', 'update.gif', 'update.png', 'training.png', 'sweep.png')}
                (a.platform_out / 'manifest.json').write_text(json.dumps({'what': 'Media for the Medium and Substack versions of RL From Zero Part 4 (TRPO), captured at device scale factor 2 from the post\u2019s own figures.',
                    'files': platform, 'notes': {'update.gif': 'Update 24 of the recorded run, opening on its effect so a still copy makes sense alone.', 'lab.png': 'A one-state teaching model, not the recorded run.'},
                    'also_used': {'title image': 'assets/media/rl/trpo/trpo-hero.png', 'training clip': 'assets/media/rl/trpo/trpo-training.gif', 'real agent': 'assets/media/rl/trpo/acrobot-trpo.gif'}}, indent=1) + '\n')
            assert not errors, errors
            browser.close()
    finally:
        server.shutdown()
    for stem, frames_, durations_, extra in (
        ('trpo-update', frames, durations, {'schedule': schedule, 'what': 'Figure 2 of the TRPO post: recorded updates shown phase by phase.',
                                            'interpretation': 'Edited highlights of 3 of the 48 recorded updates. Every value comes from the training run.'}),
        ('trpo-training', frames2, durations2, {'flights': flights, 'what': 'Figure 3 of the TRPO post: five real flights of saved policies from test start 1, sampled and greedy.',
                                                'interpretation': 'Flights of per-update snapshots of the recorded run on a fixed test start; one start per segment, so a demonstration, not an evaluation statistic.'})):
        gif, webm, mp4 = (a.out / f'{stem}.{ext}' for ext in ('gif', 'webm', 'mp4'))
        total = sum(durations_)
        info = {'what': extra['what'], 'interpretation': extra['interpretation'], 'frames': len(frames_), 'duration_ms': total,
                'capture': {'device_scale_factor': 2, 'viewport_css_px': [1280, 1000], 'frame_px': list(frames_[0].size)},
                'gif': describe(gif, {'size': list(Image.open(gif).size), 'scale_from_capture': 0.5}),
                'webm': describe(webm, probe(webm)), 'mp4': describe(mp4, probe(mp4)),
                'poster': describe(a.out / f'{stem}.png', {'size': list(Image.open(a.out / f'{stem}.png').size)})}
        for key in ('schedule', 'flights'):
            if key in extra:
                info[key] = extra[key]
        for kind in ('webm', 'mp4'):
            assert abs(info[kind]['duration_s'] * 1000 - total) <= 40, (kind, info[kind]['duration_s'], total)
        assert info['gif']['bytes'] < 25 * 1024 * 1024, 'GIF must stay under 25 MB for Medium'
        guard(a.out / f'{stem}.json')
        (a.out / f'{stem}.json').write_text(json.dumps(info, indent=1) + '\n')
        print(json.dumps({k: info[k] for k in ('frames', 'duration_ms')} | {k: (info[k]['bytes'], info[k].get('duration_s')) for k in ('gif', 'webm', 'mp4')}))
    if platform:
        print('platform:', json.dumps({k: (v['bytes'], v['size']) for k, v in platform.items()}))


if __name__ == '__main__':
    main()
