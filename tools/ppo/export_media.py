#!/usr/bin/env python3
"""Export portable media for the PPO post from its rendered figures.

Captures, at device scale factor 2 from a built preview:
  ppo-update.png              2x poster: update 1 after its four passes
  ppo-update.gif/.webm/.mp4   update 1 phase by phase, its four passes animated step by step, then update 119's
                              samples outside the band
  ppo-training.png            2x poster: the whole of Figure 3 at update 38
  ppo-training.gif/.webm/.mp4 three real flights from Figure 3: before training (sampled), after update 38 (greedy),
                              after the last update (sampled)
  ppo-update.json, ppo-training.json  what each file is, its inputs, sizes and timings
With --platform-out it also writes the stills for the Medium and Substack drafts: lab.png, update.gif and
update.png (update 1's four passes, opening on their end so a still copy makes sense alone), training.png,
sweep.png and a manifest. Videos are 50 fps with the same holds as the GIF.

Usage: export_media.py --site <preview dir> --out <media dir> [--platform-out <dir>] [--url /blog/rl-from-zero/ppo/]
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

FLIGHTS = [  # (saved-policy position in Figure 3, mode, start index, note)
    (0, 'sampled', 0, 'Before training, sampled pushes: the pole falls'),
    (19, 'greedy', 0, 'After update 38, greedy: 500 steps from every test start'),
    (62, 'sampled', 0, 'After the last update, sampled pushes'),
]


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def describe(path, extra):
    return {'path': f'assets/media/rl/ppo/{path.name}', 'bytes': path.stat().st_size, 'sha256': sha(path), **extra}


def guard(path):
    """Never overwrite a figure's data file: clip metadata and figure data must not share a name."""
    if path.exists():
        try:
            if 'schema' in json.loads(path.read_text()):
                raise SystemExit(f'{path} holds figure data; refusing to overwrite it with clip metadata')
        except json.JSONDecodeError:
            pass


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
    p.add_argument('--url', default='/blog/rl-from-zero/ppo/')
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
            page.wait_for_function('document.documentElement.dataset.ppoReady === "true"', timeout=30000)
            update = page.locator('[data-ppo-update]')
            frame = lambda i, ph, f=None, note='': page.evaluate('([i, p, f, n]) => window.PPOPilot.update.exportFrame(i, p, f, n)', [i, ph, f, note])
            n_frames = page.evaluate('window.PPOPilot.update.frames(0)')
            # Give every exported phase the same panel height, so frames do not jump and the figure frame stays whole.
            tallest = 0
            for i, ph, f in [(0, 0, None), (0, 1, None), (0, 2, None), (0, 3, n_frames - 1), (0, 4, None), (0, 5, None), (2, 5, None)]:
                frame(i, ph, f, 'x')
                tallest = max(tallest, page.evaluate("Math.max(...[...document.querySelectorAll('[data-ppo-update] .rlpp-update-grid > .rlpp-panel')].map(p => p.getBoundingClientRect().height))"))
            page.evaluate(f"document.querySelectorAll('[data-ppo-update] .rlpp-update-grid > .rlpp-panel').forEach(p => {{ p.style.minHeight = '{tallest}px'; }})")
            frame(0, 3)
            shot(update).save(a.out / 'ppo-update.png', optimize=True)
            frames, durations, schedule = [], [], []
            def hold(i, ph, ms, note, f=None):
                frame(i, ph, f, note); frames.append(shot(update)); durations.append(ms)
                schedule.append({'update': [1, 61, 119][i], 'phase': ph + 1, 'frame': f, 'hold_ms': ms, 'note': note})
            hold(0, 0, 4400, 'Update 1 of 123, recorded: the rollout')
            hold(0, 1, 6000, 'Update 1: advantages')
            hold(0, 2, 6000, 'The clip')
            for f in range(n_frames):
                hold(0, 3, 2400 if f == n_frames - 1 else 120, 'Update 1: four passes over the same batch', f)
            hold(0, 4, 6000, 'Update 1: the critic')
            hold(0, 5, 6400, 'Update 1: what changed')
            hold(2, 5, 6400, 'Update 119: a quarter of the samples ended outside the band')
            frames = pad_to(frames)
            write_gif(frames, durations, a.out / 'ppo-update.gif')
            write_videos(frames, durations, str(a.out / 'ppo-update'), a.out / 'frames-update')
            training = page.locator('[data-ppo-training]')
            api = 'window.PPOPilot.training'
            page.evaluate(f'{api}.exportFrame(19, 0, "greedy")')
            shot(training).save(a.out / 'ppo-training.png', optimize=True)
            side = page.locator('[data-ppo-training] .rlpp-training-side')
            frames2, durations2, flights = [], [], []
            for pos, mode, start, note in FLIGHTS:
                n = page.evaluate(f'([p, s, m]) => {api}.pathLength(p, s, m)', [pos, start, mode])
                stride = 2 if n > 100 else 1        # positions are stored every second step; long flights play at four steps a frame
                ks = list(range(0, n - 1, stride)) + [n - 1]
                for j, k in enumerate(ks):
                    page.evaluate(f'([p, s, m, k, note]) => {api}.exportFrame(p, s, m, k, note)', [pos, start, mode, k, note])
                    frames2.append(shot(side)); durations2.append(1600 if j == len(ks) - 1 else 40)
                flights.append({'position': pos, 'mode': mode, 'start': start + 1, 'stored_positions': n, 'note': note})
            frames2 = pad_to(frames2)
            write_gif(frames2, durations2, a.out / 'ppo-training.gif')
            write_videos(frames2, durations2, str(a.out / 'ppo-training'), a.out / 'frames-training')
            if a.platform_out:
                a.platform_out.mkdir(parents=True, exist_ok=True)
                page.evaluate('window.PPOPilot.lab.render()')
                page.locator('[data-ppo-lab]').screenshot(path=str(a.platform_out / 'lab.png'), animations='disabled')
                page.evaluate(f'{api}.exportFrame(19, 0, "greedy")')
                training.screenshot(path=str(a.platform_out / 'training.png'), animations='disabled')
                page.evaluate('window.PPOPilot.sweep.exportFrame(2, 0, null)')
                page.locator('[data-ppo-sweep]').screenshot(path=str(a.platform_out / 'sweep.png'), animations='disabled')
                pf, pd = [], []
                frame(0, 3, n_frames - 1, 'Update 1 of 123, recorded: four passes over the same batch'); pf.append(shot(update)); pd.append(3200)
                for f in range(0, n_frames, 2):
                    frame(0, 3, f, 'Update 1 of 123, recorded: four passes over the same batch'); pf.append(shot(update)); pd.append(160)
                frame(0, 3, n_frames - 1, 'Update 1 of 123, recorded: four passes over the same batch'); pf.append(shot(update)); pd.append(3200)
                pf = pad_to(pf)
                frame(0, 3, n_frames - 1, 'Update 1 of 123, recorded: four passes over the same batch'); shot(update).save(a.platform_out / 'update.png', optimize=True)
                write_gif(pf, pd, a.platform_out / 'update.gif')
                platform = {name: {'bytes': (a.platform_out / name).stat().st_size, 'sha256': sha(a.platform_out / name), 'size': list(Image.open(a.platform_out / name).size)}
                            for name in ('lab.png', 'update.gif', 'update.png', 'training.png', 'sweep.png')}
                (a.platform_out / 'manifest.json').write_text(json.dumps({'what': 'Media for the Medium and Substack versions of RL From Zero Part 5 (PPO), captured at device scale factor 2 from the post\u2019s own figures.',
                    'files': platform, 'notes': {'update.gif': 'Update 1 of the recorded run, its four passes step by step, opening on their end so a still copy makes sense alone.', 'lab.png': 'A one-state teaching model, not the recorded run.'},
                    'also_used': {'title image': 'assets/media/rl/ppo/ppo-hero.png', 'training clip': 'assets/media/rl/ppo/ppo-training.gif', 'real agent': 'assets/media/rl/ppo/cartpole-ppo.gif'}}, indent=1) + '\n')
            assert not errors, errors
            browser.close()
    finally:
        server.shutdown()
    for stem, frames_, durations_, extra in (
        ('ppo-update', frames, durations, {'schedule': schedule, 'what': 'Figure 2 of the PPO post: update 1 of the recorded run phase by phase, its four passes animated step by step, then update 119.',
                                           'interpretation': 'Two of the 123 recorded updates. Every value comes from the training run; the scatter shows 600 randomly drawn samples of each update.'}),
        ('ppo-training', frames2, durations2, {'flights': flights, 'what': 'Figure 3 of the PPO post: three real flights of saved policies from test start 1.',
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
