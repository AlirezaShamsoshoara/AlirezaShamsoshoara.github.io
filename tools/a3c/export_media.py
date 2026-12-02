#!/usr/bin/env python3
"""Export portable media for the A3C post from its rendered figures.

Captures Figure 2 (the four featured recorded updates, phase by phase) and Figure 4
(the saved checkpoints in order, then one greedy flight) at device scale factor 2 from a
built preview, then writes into the media folder:
  a3c-update.png            2x poster (update 1, its Effect phase)
  a3c-update.gif/.webm/.mp4  edited highlights of the four featured updates
  a3c-training.png          2x poster (the best checkpoint on the test starts, landed)
  a3c-training.gif/.webm/.mp4 the best checkpoint first, every other checkpoint, then one flight
  a3c-update.json, a3c-training.json  what each file is, its inputs, sizes and timings
Videos are 50 fps with the same holds as the GIF.

Usage: export_media.py --site <preview dir> --out <dir> --browser <chrome> [--url /blog/rl-from-zero/a3c/]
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

UPDATE_SCHEDULE = [  # (featured update index, phase 0..5, hold ms)
    (0, 0, 3200), (0, 1, 3000), (0, 2, 3400), (0, 3, 3200), (0, 4, 3200), (0, 5, 4400),
    (1, 0, 3000), (1, 1, 3000), (1, 2, 4000), (1, 5, 3600),
    (2, 0, 3000), (2, 2, 3400), (2, 5, 4400),
    (3, 0, 3000), (3, 5, 4400),
]
KEY_HOLDS = {170001: 1600, 200016: 1600, 270007: 1600, 280035: 2000}
NOTE = 'Edited highlights: 4 of 25,786 recorded updates from the training run, shown phase by phase.'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def describe(path, extra):
    return {'path': f'assets/media/rl/a3c/{path.name}', 'bytes': path.stat().st_size, 'sha256': sha(path), **extra}


def shot(locator):
    return Image.open(io.BytesIO(locator.screenshot(animations='disabled'))).convert('RGB')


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
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=a.browser)
            page = browser.new_page(viewport={'width': 1280, 'height': 1000}, device_scale_factor=2)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(f'http://127.0.0.1:{server.server_port}{a.url}', wait_until='networkidle')
            page.wait_for_function('document.documentElement.dataset.a3cReady === "true"', timeout=30000)
            meta = page.evaluate('window.A3CPilot.update.updates')
            update = page.locator('[data-a3c-update]')
            frame = lambda i, ph: page.evaluate('([i, p, n]) => window.A3CPilot.update.exportFrame(i, p, null, n)', [i, ph, NOTE])
            frame(0, 5)
            shot(update).save(a.out / 'a3c-update.png', optimize=True)
            tallest = 0
            for i, ph, _ in UPDATE_SCHEDULE:
                frame(i, ph); tallest = max(tallest, update.bounding_box()['height'])
            update.evaluate('(el, h) => { el.style.height = h + "px"; }', int(tallest) + 2)
            frames, durations, schedule = [], [], []
            for i, ph, ms in UPDATE_SCHEDULE:
                frame(i, ph); frames.append(shot(update)); durations.append(ms)
                schedule.append({'update': meta[i]['version'], 'key': meta[i]['key'], 'phase': ph + 1, 'hold_ms': ms})
            update.evaluate('el => { el.style.height = ""; }')
            write_gif(frames, durations, a.out / 'a3c-update.gif')
            write_videos(frames, durations, str(a.out / 'a3c-update'), a.out / 'frames-update')
            training = page.locator('[data-a3c-training]')
            api = 'window.A3CPilot.training'
            cps = page.evaluate(f'{api}.checkpoints')
            best = page.evaluate(f'{api}.bestIndex')
            last = page.evaluate(f'([i]) => {api}.pathLength(i, 0) - 1', [best])
            show = lambda i, f=None: page.evaluate(f'([i, f]) => {api}.exportFrame(i, 0, f)', [i, f])
            show(best, last)
            poster = shot(training)
            poster.save(a.out / 'a3c-training.png', optimize=True)
            frames2, durations2 = [poster], [2400]
            indices = sorted(set(list(range(0, len(cps), 2)) + [len(cps) - 1] + [k for k, c in enumerate(cps) if c['step'] in KEY_HOLDS]))
            for k in indices:
                show(k); frames2.append(shot(training)); durations2.append(KEY_HOLDS.get(cps[k]['step'], 700))
            for f in list(range(0, last, 2)) + [last]:
                show(best, f); frames2.append(shot(training)); durations2.append(40)
            frames2.append(frames2[-1]); durations2.append(2400)
            assert len({im.size for im in frames2}) == 1, {im.size for im in frames2}
            write_gif(frames2, durations2, a.out / 'a3c-training.gif')
            write_videos(frames2, durations2, str(a.out / 'a3c-training'), a.out / 'frames-training')
            assert not errors, errors
            browser.close()
    finally:
        server.shutdown()
    for stem, frames_, durations_, extra in (
        ('a3c-update', frames, durations, {'schedule': schedule, 'what': 'Figure 2 of the A3C post: four recorded updates shown phase by phase.',
                                           'interpretation': 'Edited highlights of 4 of 25,786 recorded updates. Every value comes from the training run; the other updates are in the recording, not simulated.'}),
        ('a3c-training', frames2, durations2, {'what': 'Figure 4 of the A3C post: the best checkpoint on the 10 test starts, then every other saved checkpoint, then that best checkpoint flying from start 1.',
                                               'interpretation': 'Greedy flights of saved checkpoints from one recorded run on 10 fixed starts; the best is chosen on those same starts, so it is a demonstration, not an evaluation statistic.'})):
        gif, webm, mp4 = (a.out / f'{stem}.{ext}' for ext in ('gif', 'webm', 'mp4'))
        total = sum(durations_)
        info = {'what': extra['what'], 'interpretation': extra['interpretation'], 'frames': len(frames_), 'duration_ms': total,
                'capture': {'device_scale_factor': 2, 'viewport_css_px': [1280, 1000], 'frame_px': list(frames_[0].size)},
                'gif': describe(gif, {'size': list(Image.open(gif).size), 'scale_from_capture': 0.5}),
                'webm': describe(webm, probe(webm)), 'mp4': describe(mp4, probe(mp4)),
                'poster': describe(a.out / f'{stem}.png', {'size': list(Image.open(a.out / f'{stem}.png').size)})}
        if 'schedule' in extra:
            info['schedule'] = extra['schedule']
        for kind in ('webm', 'mp4'):
            assert abs(info[kind]['duration_s'] * 1000 - total) <= 40, (kind, info[kind]['duration_s'], total)
        assert info['gif']['bytes'] < 25 * 1024 * 1024, 'GIF must stay under 25 MB for Medium'
        (a.out / f'{stem}.json').write_text(json.dumps(info, indent=1) + '\n')
        print(json.dumps({k: info[k] for k in ('frames', 'duration_ms')} | {k: (info[k]['bytes'], info[k].get('duration_s')) for k in ('gif', 'webm', 'mp4')}))


if __name__ == '__main__':
    main()
