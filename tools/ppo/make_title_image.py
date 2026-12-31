#!/usr/bin/env python3
"""Draw the PPO post's title image from the recorded run.

Left (top on phones): CartPole at step 300 of update 119's rollout, drawn from the recorded cart
position and pole angle, with faded earlier poses. Right (bottom on phones): update 1's randomly drawn
samples after all four passes, probability ratio against advantage, with the clip band from 0.8 to 1.2;
ochre samples were switched off by the clip in the last pass. Writes a wide SVG (1200 x 420), optionally its
2x PNG, and optionally a stacked phone SVG (720 x 900).

Usage: make_title_image.py --media <assets/media/rl/ppo> --out <svg> [--png <png>] [--mobile-out <svg>]
"""
import argparse
import base64
import json
import math
import pathlib

import numpy as np

INK, MUTED, GRID, BLUE, GREEN, OCHRE = '#1d2733', '#56616e', '#eef1f4', '#2356a8', '#39754d', '#996418'
FONT = '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif'


def i16(b64):
    return np.frombuffer(base64.b64decode(b64), dtype='<i2')


def load(media):
    data = json.loads((media / 'ppo-update-steps.json').read_text())
    by = {u['update']: u for u in data['updates']}
    late, first = by[119], by[1]
    x = i16(late['scene']['x']) / data['scale']; th = i16(late['scene']['theta']) / data['scale']
    D = first['drawn']; ratio = i16(first['ratio']).reshape(len(first['frames']), D)[-1] / 10000 + 1
    adv = i16(first['adv_batch']) / 1000
    packed = np.frombuffer(base64.b64decode(first['clip_off']), dtype=np.uint8).reshape(first['epochs'], -1)
    off = np.unpackbits(packed, axis=1, bitorder='little')[-1, :D].astype(bool)
    return first, x, th, ratio, adv, off


def cart_panel(w, x, th, x0, title_y, width, cx0, ground, k, fs, caption_y=None):
    w(f'<text x="{x0}" y="{title_y}" font-size="{fs[0]}" fill="{MUTED}">CartPole, balancing (update 119)</text>')
    t = 300
    sx = lambda v: cx0 + (v - x[t]) * k     # the view follows the cart, so it sits in the middle of its panel
    w(f'<line x1="{x0}" x2="{x0 + width}" y1="{ground}" y2="{ground}" stroke="#b7c1cc" stroke-width="3"/>')
    pivot = ground - 0.34 * k
    for g, a in zip(range(t - 12, t, 6), (0.25, 0.42)):
        gx = sx(x[g])
        w(f'<line x1="{gx:.1f}" y1="{pivot:.1f}" x2="{gx + k * math.sin(th[g]):.1f}" y2="{pivot - k * math.cos(th[g]):.1f}" stroke="#9fb3cf" stroke-width="{k * 0.07:.1f}" stroke-linecap="round" opacity="{a}"/>')
    cx = sx(x[t]); cw, ch = 0.56 * k, 0.3 * k
    w(f'<rect x="{cx - cw / 2:.1f}" y="{pivot:.1f}" width="{cw:.1f}" height="{ch:.1f}" rx="4" fill="#fff" stroke="{INK}" stroke-width="3.5"/>')
    w(f'<line x1="{cx:.1f}" y1="{pivot:.1f}" x2="{cx + k * math.sin(th[t]):.1f}" y2="{pivot - k * math.cos(th[t]):.1f}" stroke="{INK}" stroke-width="{k * 0.09:.1f}" stroke-linecap="round"/>')
    w(f'<circle cx="{cx:.1f}" cy="{pivot:.1f}" r="{k * 0.055:.1f}" fill="#fff" stroke="{INK}" stroke-width="3"/>')
    if caption_y is not None:
        w(f'<text x="{x0}" y="{caption_y}" font-size="{fs[1]}" fill="{INK}">Each update: 2,048 steps, then 4 passes</text>')
        w(f'<text x="{x0}" y="{caption_y + fs[1] * 1.35:.1f}" font-size="{fs[1]}" fill="{INK}">of 32 minibatch steps over the same batch.</text>')


def scatter_panel(w, first, ratio, adv, off, x0, y0, W, H, fs, compact=False):
    w(f'<text x="{x0 - 52}" y="{y0 - 46}" font-size="{fs[0]}" fill="{MUTED}">The clip at work: one update, 600 drawn samples</text>')
    w(f'<text x="{x0 - 52}" y="{y0 - 14}" font-size="{fs[2]}" fill="{MUTED}">update 1 of the recorded run, after all four passes</text>')
    X = lambda a: x0 + (min(max(a, -3), 3) + 3) / 6 * W
    Y = lambda r: y0 + (1 - (min(max(r, 0.6), 1.42) - 0.6) / 0.82) * H
    w(f'<rect x="{x0}" y="{y0}" width="{W}" height="{H}" fill="none" stroke="#b7c1cc"/>')
    w(f'<rect x="{x0}" y="{Y(1.2):.1f}" width="{W}" height="{Y(0.8) - Y(1.2):.1f}" fill="#eef4ee"/>')
    for v in (0.8, 1.2):
        w(f'<line x1="{x0}" x2="{x0 + W}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="{GREEN}" stroke-width="2" stroke-dasharray="6 5"/>')
    for v in (0.8, 1.0, 1.2, 1.4):
        w(f'<text x="{x0 - 8}" y="{Y(v) + fs[3] * 0.35:.1f}" font-size="{fs[3]}" fill="{MUTED}" text-anchor="end">{v:g}</text>')
    order = np.argsort(off)
    for j in order:
        w(f'<circle cx="{X(adv[j]):.1f}" cy="{Y(ratio[j]):.1f}" r="{3.6 if off[j] else 2.8}" fill="{OCHRE if off[j] else BLUE}" opacity="{0.95 if off[j] else 0.45}"/>')
    w(f'<text x="{x0 + W - 8}" y="{Y(1.2) - 8:.1f}" font-size="{fs[2]}" fill="#2f6545" text-anchor="end">clip band, 0.8 to 1.2</text>')
    ex = first['examples']['farthest']
    if ex and ex['drawn']:
        ex_x, ex_y = X(ex['adv_batch']), Y(ex['ratio_final'])
        w(f'<circle cx="{ex_x:.1f}" cy="{ex_y:.1f}" r="9" fill="none" stroke="{INK}" stroke-width="2.5"/>')
        w(f'<text x="{ex_x + 14:.1f}" y="{ex_y + 5:.1f}" font-size="{fs[2]}" fill="{INK}">ratio {ex["ratio_final"]:.2f}, never clipped</text>')
    w(f'<text x="{x0 + W}" y="{y0 + H + fs[2] * 2:.1f}" font-size="{fs[2]}" fill="{MUTED}" text-anchor="end">advantage, rescaled</text>')
    if compact:
        w(f'<text x="{x0 - 52}" y="{y0 + H + fs[2] * 2:.1f}" font-size="{fs[2]}" fill="{MUTED}">ochre: switched off in the last pass</text>')
    else:
        w(f'<text x="{x0}" y="{y0 + H + fs[2] * 2:.1f}" font-size="{fs[2]}" fill="{MUTED}">ochre: switched off by the clip in the last pass</text>')


def head(width, height):
    return [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-labelledby="ppo-hero-title ppo-hero-desc" font-family="{FONT}">',
            '<title id="ppo-hero-title">The clip at work</title>',
            '<desc id="ppo-hero-desc">Left: CartPole late in training, in update 119 of the recorded run. Right: update 1, the probability ratio of 600 randomly drawn samples after its four passes, against their advantage, with the clip band from 0.8 to 1.2. Some samples end outside the band, one at a ratio of 1.36 although the clip never switched it off.</desc>',
            f'<rect width="{width}" height="{height}" fill="#ffffff"/>']


def build(media):
    first, x, th, ratio, adv, off = load(media)
    out = head(1200, 420)
    cart_panel(out.append, x, th, 40, 46, 380, 230, 300, 150, (19, 15), caption_y=370)
    scatter_panel(out.append, first, ratio, adv, off, 600, 92, 560, 250, (19, 15, 14, 13))
    return '\n'.join(out + ['</svg>'])


def build_mobile(media):
    first, x, th, ratio, adv, off = load(media)
    out = head(720, 900)
    cart_panel(out.append, x, th, 40, 56, 640, 360, 380, 230, (34, 0))
    scatter_panel(out.append, first, ratio, adv, off, 92, 560, 588, 270, (30, 0, 24, 24), compact=True)
    return '\n'.join(out + ['</svg>'])


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--media', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--png', type=pathlib.Path)
    p.add_argument('--mobile-out', type=pathlib.Path)
    a = p.parse_args()
    a.out.write_text(build(a.media) + '\n')
    print(f'wrote {a.out} ({a.out.stat().st_size} bytes)')
    if a.mobile_out:
        a.mobile_out.write_text(build_mobile(a.media) + '\n')
        print(f'wrote {a.mobile_out} ({a.mobile_out.stat().st_size} bytes)')
    if a.png:
        from playwright.sync_api import sync_playwright
        svg = a.out.read_text()
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page(viewport={'width': 1200, 'height': 420}, device_scale_factor=2)
            page.set_content(f'<html><body style="margin:0;background:#fff">{svg}</body></html>')
            page.locator('svg').screenshot(path=str(a.png))
            browser.close()
        print(f'wrote {a.png}')


if __name__ == '__main__':
    main()
