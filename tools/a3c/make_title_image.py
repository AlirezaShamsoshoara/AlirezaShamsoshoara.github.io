#!/usr/bin/env python3
"""Draw the A3C post's title image from the recorded run.

Left: the four workers' current flights at the middle of the run. Middle: the one
shared network, with its actor head (four action probabilities) and critic head.
Right: update 1's effect, per action: the average rescaled advantage of its samples
and the change in its probability. Writes an SVG and, with --png, a 2x PNG.

Usage: make_title_image.py --media <assets/media/rl/a3c> --out <svg> [--png <png> --browser <chrome>]
"""
import argparse
import json
import math
import pathlib

INK, MUTED, RULE, BLUE, OCHRE, GREEN, SLATE = '#1d2733', '#56616e', '#d5dbe2', '#2356a8', '#996418', '#39754d', '#56616e'
WORKER = [BLUE, GREEN, OCHRE, SLATE]
ACTIONS = ['Do nothing', 'Left engine', 'Main engine', 'Right engine']
BODY = [(-14, 17), (-17, 0), (-17, -10), (17, -10), (17, 0), (14, 17)]


def f(x, digits=3):
    return f'{float(x):.{digits}g}'.replace('-', '\u2212')


def signed(x, decimals):
    text = f'{abs(x):.{decimals}f}'
    return ('+' if x >= 0 else '\u2212') + text


def mini_scene(out, snap, ox, oy, w, h):
    sx = lambda x: ox + x / 20 * w
    sy = lambda y: oy + h - (y + 0.4) / 16.4 * h
    terrain = snap['terrain'] + [[20, 0], [0, 0]]
    out.append(f'<polygon points="{" ".join(f"{sx(x):.1f},{sy(y):.1f}" for x, y in terrain)}" fill="#eef1f4" stroke="#8d99a6" stroke-width="1"/>')
    for x in snap['helipad'][:2]:
        top = sy(snap['helipad'][2]) - 15
        out.append(f'<line x1="{sx(x):.1f}" y1="{sy(snap["helipad"][2]):.1f}" x2="{sx(x):.1f}" y2="{top:.1f}" stroke="{MUTED}" stroke-width="1"/>')
        out.append(f'<path d="M{sx(x):.1f},{top:.1f} l0,4 l8,-2 z" fill="{OCHRE}"/>')
    color = WORKER[snap['worker']]
    path = snap['path']
    out.append(f'<polyline points="{" ".join(f"{sx(p[0]):.1f},{sy(p[1]):.1f}" for p in path)}" fill="none" stroke="{color}" stroke-width="2"/>')
    x, y, a = path[-1]
    scale = w / 20 / 30 * 1.6
    pts = []
    for px, py in BODY:
        c, s = math.cos(a), math.sin(a)
        wx, wy = px * c - py * s, px * s + py * c
        pts.append(f'{sx(x) + wx * scale:.1f},{sy(y) - wy * scale:.1f}')
    out.append(f'<polygon points="{" ".join(pts)}" fill="#ffffff" stroke="{INK}" stroke-width="1.2"/>')
    out.append(f'<rect x="{ox}" y="{oy}" width="{w}" height="{h}" fill="none" stroke="{RULE}" stroke-width="1"/>')


def build(media):
    updates = json.loads((media / 'a3c-update-steps.json').read_text())
    asyncdoc = json.loads((media / 'a3c-async.json').read_text())
    first = next(u for u in updates['updates'] if u['key'] == 'first-update')
    per_action = first['per_action']
    out = []
    w = out.append
    w('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" '
      'aria-labelledby="a3c-hero-title a3c-hero-desc" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif">')
    w('<title id="a3c-hero-title">Four workers, one shared actor-critic network</title>')
    changes = ', '.join(f"{ACTIONS[a['action']].lower()} {signed(a['mean_change'] * 100, 2)} points" for a in per_action)
    w(f'<desc id="a3c-hero-desc">Four workers fly their own landers and push updates to one shared network with an actor head and a critic head. '
      f'In update 1 of the recorded run, each action\u2019s probability moved the way its average rescaled advantage asked: {changes}.</desc>')
    w('<rect width="1200" height="420" fill="#ffffff"/>')
    # Panel A: four workers.
    w(f'<text x="40" y="54" font-size="19" fill="{MUTED}">Four workers fly at once</text>')
    for i, snap in enumerate(asyncdoc['snapshot']):
        ox, oy = 40 + (i % 2) * 150, 76 + (i // 2) * 128
        mini_scene(out, snap, ox, oy, 138, 104)
        w(f'<text x="{ox + 6}" y="{oy + 18}" font-size="13" fill="{WORKER[snap["worker"]]}" font-weight="700">worker {snap["worker"]}</text>')
    w(f'<text x="40" y="358" font-size="15" fill="{INK}">Each flies its own lander and</text>')
    w(f'<text x="40" y="378" font-size="15" fill="{INK}">keeps its own copy of the network.</text>')
    # Arrows between workers and the shared network.
    w(f'<line x1="342" y1="178" x2="404" y2="178" stroke="{MUTED}" stroke-width="1.5"/><path d="M402,172 L412,178 L402,184 z" fill="{MUTED}"/>')
    w(f'<text x="376" y="166" font-size="14" fill="{MUTED}" text-anchor="middle">push</text>')
    w(f'<line x1="412" y1="222" x2="350" y2="222" stroke="{MUTED}" stroke-width="1.5"/><path d="M352,216 L342,222 L352,228 z" fill="{MUTED}"/>')
    w(f'<text x="376" y="246" font-size="14" fill="{MUTED}" text-anchor="middle">copy</text>')
    # Panel B: the shared network.
    w(f'<text x="430" y="54" font-size="19" fill="{MUTED}">One shared network</text>')
    inputs = [(450, 96 + i * 34) for i in range(8)]
    hidden = [[(540, 110 + i * 34) for i in range(7)], [(620, 110 + i * 34) for i in range(7)]]
    actor = [(712, 104 + i * 40) for i in range(4)]
    critic = (712, 300)
    for ix, iy in inputs:
        for hx, hy in hidden[0]:
            w(f'<line x1="{ix + 6}" y1="{iy}" x2="{hx - 7}" y2="{hy}" stroke="#e3e7ec" stroke-width="1"/>')
    for hx, hy in hidden[0]:
        for gx, gy in hidden[1]:
            w(f'<line x1="{hx + 7}" y1="{hy}" x2="{gx - 7}" y2="{gy}" stroke="#e8ecf0" stroke-width="1"/>')
    for gx, gy in hidden[1]:
        for ax, ay in actor + [critic]:
            w(f'<line x1="{gx + 7}" y1="{gy}" x2="{ax - 11}" y2="{ay}" stroke="{RULE}" stroke-width="1"/>')
    for ix, iy in inputs:
        w(f'<circle cx="{ix}" cy="{iy}" r="6" fill="#ffffff" stroke="{INK}" stroke-width="1.2"/>')
    for layer in hidden:
        for hx, hy in layer:
            w(f'<circle cx="{hx}" cy="{hy}" r="7" fill="#ffffff" stroke="#8d99a6" stroke-width="1.2"/>')
    w(f'<text x="450" y="384" font-size="14" fill="{MUTED}" text-anchor="middle">8 inputs</text>')
    w(f'<text x="580" y="384" font-size="14" fill="{MUTED}" text-anchor="middle">shared body, 2 \u00d7 128</text>')
    for k, (ax, ay) in enumerate(actor):
        w(f'<circle cx="{ax}" cy="{ay}" r="11" fill="#eef3fb" stroke="{BLUE}" stroke-width="1.6"/>')
        w(f'<text x="{ax + 18}" y="{ay + 5}" font-size="14" fill="{INK}">{ACTIONS[k]}</text>')
    w(f'<text x="712" y="78" font-size="15" font-weight="700" fill="{BLUE}" text-anchor="middle">actor: \u03c0(a | s)</text>')
    w(f'<circle cx="{critic[0]}" cy="{critic[1]}" r="11" fill="#fbf4e6" stroke="{OCHRE}" stroke-width="1.6"/>')
    w(f'<text x="{critic[0] + 18}" y="{critic[1] + 5}" font-size="15" font-weight="700" fill="{OCHRE}">critic: V(s)</text>')
    # Panel C: update 1's effect.
    cx0 = 862
    w(f'<text x="{cx0}" y="54" font-size="19" fill="{MUTED}">One push, update 1</text>')
    w(f'<text x="{cx0}" y="86" font-size="13" fill="{MUTED}">average rescaled advantage</text>')
    w(f'<text x="{cx0 + 170}" y="86" font-size="13" fill="{MUTED}">change in probability</text>')
    max_adv = max(abs(a['mean_normalized']) for a in per_action)
    max_chg = max(abs(a['mean_change']) for a in per_action)
    for i, a in enumerate(per_action):
        y = 112 + i * 62
        w(f'<text x="{cx0}" y="{y}" font-size="15" fill="{INK}">{ACTIONS[a["action"]]}</text>')
        for col, value, scale, label in ((0, a['mean_normalized'], max_adv, signed(a['mean_normalized'], 2)), (170, a['mean_change'], max_chg, f'{signed(a["mean_change"] * 100, 2)} pts')):
            mid = cx0 + col + 75
            length = abs(value) / scale * 58
            color = BLUE if value >= 0 else OCHRE
            x = mid if value >= 0 else mid - length
            w(f'<line x1="{mid}" y1="{y + 8}" x2="{mid}" y2="{y + 30}" stroke="#8d99a6" stroke-width="1"/>')
            w(f'<rect x="{x:.1f}" y="{y + 12}" width="{max(1, length):.1f}" height="14" rx="2" fill="{color}"/>')
            tx = mid - 8 if value >= 0 else mid + 8
            anchor = 'end' if value >= 0 else 'start'
            w(f'<text x="{tx}" y="{y + 24}" font-size="13" fill="{INK}" text-anchor="{anchor}">{label}</text>')
    w(f'<text x="{cx0}" y="372" font-size="15" fill="{INK}">Actions that beat the rollout\u2019s average</text>')
    w(f'<text x="{cx0}" y="392" font-size="15" fill="{INK}">became more likely.</text>')
    w('</svg>')
    return '\n'.join(out)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--media', type=pathlib.Path, required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    p.add_argument('--png', type=pathlib.Path)
    p.add_argument('--browser')
    a = p.parse_args()
    svg = build(a.media)
    a.out.write_text(svg + '\n')
    print(f'wrote {a.out} ({a.out.stat().st_size} bytes)')
    if a.png:
        from playwright.sync_api import sync_playwright
        from PIL import Image
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=a.browser)
            page = browser.new_page(viewport={'width': 1200, 'height': 420}, device_scale_factor=2)
            page.set_content(f'<html><body style="margin:0;background:#fff">{svg}</body></html>')
            page.locator('svg').screenshot(path=str(a.png))
            browser.close()
        image = Image.open(a.png)
        assert image.size == (2400, 840), image.size
        print(f'wrote {a.png} {image.size}')


if __name__ == '__main__':
    main()
