#!/usr/bin/env python3
"""Draw the TRPO post's title image from the recorded run.

Left (top on phones): the Acrobot at the step the first copy reached the goal in update 24, drawn
from the recorded final observation, with faded earlier postures. Right (bottom on phones): update
24's real KL along two directions, measured by the recorder's probes: TRPO's natural-gradient direction
and the plain gradient, against the length of the step in weight space, with the trust-region bound.
Writes a wide SVG (1200 x 420), optionally its 2x PNG, and optionally a stacked phone SVG (720 x 900).

Usage: make_title_image.py --media <assets/media/rl/trpo> --out <svg> [--png <png>] [--mobile-out <svg>]
"""
import argparse
import base64
import json
import math
import pathlib
import struct

INK, MUTED, SOFT, GRID, BLUE, GREEN, OCHRE = '#1d2733', '#56616e', '#8d99a6', '#eef1f4', '#2356a8', '#39754d', '#996418'
FONT = '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif'


def f(x, d=3):
    return f'{x:.{d}g}'.replace('-', '\u2212')


def decode(b64, fmt):
    raw = base64.b64decode(b64)
    return struct.unpack(f'<{len(raw) // struct.calcsize(fmt)}{fmt}', raw)


def load(media):
    data = json.loads((media / 'trpo-update-steps.json').read_text())
    u = next(x for x in data['updates'] if x['update'] == 24)
    th1 = [v / data['scale'] for v in decode(u['theta1'], 'h')]
    th2 = [v / data['scale'] for v in decode(u['theta2'], 'h')]
    return u, th1, th2, u['ends'][1]['t']


def acrobot_panel(w, u, th1, th2, t, x0, title_y, width, cx, cy, k, fs, caption_y=None):
    """Title, goal line, faded earlier postures and the goal posture, pivot at (cx, cy), link length k."""
    w(f'<text x="{x0}" y="{title_y}" font-size="{fs[0]}" fill="{MUTED}">Acrobot, swinging up</text>')
    gy = cy - k
    w(f'<line x1="{x0 + 0.05 * width:.1f}" x2="{x0 + 0.95 * width:.1f}" y1="{gy:.1f}" y2="{gy:.1f}" stroke="{GREEN}" stroke-width="2" stroke-dasharray="7 6"/>')
    w(f'<text x="{x0 + 0.95 * width:.1f}" y="{gy - 9:.1f}" font-size="{fs[2]}" fill="#2f6545" text-anchor="end">goal line</text>')
    def links(a, b):
        ex, ey = math.sin(a), -math.cos(a)
        return (cx + k * ex, cy - k * ey), (cx + k * (ex + math.sin(a + b)), cy - k * (ey - math.cos(a + b)))
    for i, alpha in zip(range(t - 24, t, 6), (0.22, 0.32, 0.45, 0.6)):
        E, T = links(th1[i], th2[i])
        w(f'<polyline points="{cx:.1f},{cy:.1f} {E[0]:.1f},{E[1]:.1f} {T[0]:.1f},{T[1]:.1f}" fill="none" stroke="#9fb3cf" stroke-width="{k * 0.08:.1f}" stroke-linecap="round" stroke-linejoin="round" opacity="{alpha}"/>')
    a, b = u['ends'][1]['final']
    E, T = links(a, b)
    lw = k * 0.11
    w(f'<line x1="{cx:.1f}" y1="{cy:.1f}" x2="{E[0]:.1f}" y2="{E[1]:.1f}" stroke="{INK}" stroke-width="{lw:.1f}" stroke-linecap="round"/>')
    w(f'<line x1="{E[0]:.1f}" y1="{E[1]:.1f}" x2="{T[0]:.1f}" y2="{T[1]:.1f}" stroke="#3d4a59" stroke-width="{lw:.1f}" stroke-linecap="round"/>')
    w(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{lw * 0.75:.1f}" fill="#fff" stroke="{INK}" stroke-width="2.5"/>')
    w(f'<circle cx="{E[0]:.1f}" cy="{E[1]:.1f}" r="{lw * 0.7:.1f}" fill="#fff" stroke="{INK}" stroke-width="2.5"/>')
    w(f'<circle cx="{T[0]:.1f}" cy="{T[1]:.1f}" r="{lw * 0.6:.1f}" fill="{GREEN}"/>')
    if caption_y is not None:
        w(f'<text x="{x0}" y="{caption_y}" font-size="{fs[1]}" fill="{INK}">One batch: 8 copies \u00d7 1,024 steps,</text>')
        w(f'<text x="{x0}" y="{caption_y + fs[1] * 1.35:.1f}" font-size="{fs[1]}" fill="{INK}">then one trust-region update.</text>')


def kl_panel(w, u, x0, y0, W, H, fs, compact=False):
    """Title, subtitle, then the plot of real KL against step length for the two directions."""
    s, pg = u['scalars'], u['probe_gradient']
    w(f'<text x="{x0 - 40}" y="{y0 - 46}" font-size="{fs[0]}" fill="{MUTED}">How far one step moves the policy</text>')
    w(f'<text x="{x0 - 40}" y="{y0 - 14}" font-size="{fs[2]}" fill="{MUTED}">real KL to the old policy, update 24 of the recorded run</text>')
    norm, kmax, lmax = s['full_step_norm'], 0.06, 0.6
    X = lambda L: x0 + L / lmax * W
    Y = lambda v: y0 + H - min(v, kmax) / kmax * H
    w(f'<rect x="{x0}" y="{y0}" width="{W}" height="{H}" fill="none" stroke="#b7c1cc" stroke-width="1"/>')
    for v in (0.01, 0.02, 0.04, 0.06):
        w(f'<line x1="{x0}" x2="{x0 + W}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="{GRID}"/>')
        w(f'<text x="{x0 - 8}" y="{Y(v) + fs[3] * 0.35:.1f}" font-size="{fs[3]}" fill="{MUTED}" text-anchor="end">{v:g}</text>')
    w(f'<text x="{x0 - 8}" y="{Y(0) + fs[3] * 0.35:.1f}" font-size="{fs[3]}" fill="{MUTED}" text-anchor="end">0</text>')
    w(f'<line x1="{x0}" x2="{x0 + W}" y1="{Y(0.01):.1f}" y2="{Y(0.01):.1f}" stroke="{GREEN}" stroke-width="2" stroke-dasharray="6 5"/>')
    if compact:
        w(f'<text x="{x0 + 8}" y="{Y(0.01) - 8:.1f}" font-size="{fs[2]}" fill="#2f6545">bound \u03b4 = 0.01</text>')
    else:
        w(f'<text x="{x0 + W - 8}" y="{Y(0.01) - 8:.1f}" font-size="{fs[2]}" fill="#2f6545" text-anchor="end">bound \u03b4 = 0.01</text>')
    def line(pts, color, width):
        out = []
        for (L0, v0), (L1, v1) in zip(pts, pts[1:]):
            if not out:
                out.append((X(L0), Y(v0)))
            if L1 > lmax or v1 > kmax:
                g = min((lmax - L0) / (L1 - L0) if L1 > lmax else 1.0, (kmax - v0) / (v1 - v0) if v1 > kmax else 1.0)
                out.append((X(L0 + g * (L1 - L0)), Y(v0 + g * (v1 - v0))))
                break
            out.append((X(L1), Y(v1)))
        return f'<polyline points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in out)}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linejoin="round"/>'
    w(line([(0.0, 0.0)] + [(p['fraction'] * pg['scale_to_pred_kl'] * s['grad_norm'], p['kl']) for p in pg['curve']], OCHRE, 3))
    w(line([(0.0, 0.0)] + [(p['fraction'] * norm, p['kl']) for p in u['probe_natural']], BLUE, 3.5))
    w(f'<line x1="{X(norm):.1f}" x2="{X(norm):.1f}" y1="{y0}" y2="{y0 + H}" stroke="{SOFT}" stroke-dasharray="3 4"/>')
    for v, color, label, dy in ((pg['equal_norm']['kl'], OCHRE, f'plain gradient: KL {f(pg["equal_norm"]["kl"], 3)}', fs[2] * 0.35), (s['kl'], BLUE, f'TRPO\u2019s step: KL {f(s["kl"], 2)}', fs[2] * 1.3)):
        w(f'<circle cx="{X(norm):.1f}" cy="{Y(v):.1f}" r="6.5" fill="{color}"/>')
        w(f'<text x="{X(norm) + 12:.1f}" y="{Y(v) + dy:.1f}" font-size="{fs[2]}" fill="{INK}">{label}</text>')
    w(f'<text x="{x0 + W}" y="{y0 + H + fs[2] * 2:.1f}" font-size="{fs[2]}" fill="{MUTED}" text-anchor="end">length of the step in weight space</text>')
    if not compact:
        w(f'<text x="{X(norm):.1f}" y="{y0 + H + fs[2] * 2:.1f}" font-size="{fs[2]}" fill="{MUTED}" text-anchor="middle">TRPO\u2019s step</text>')


def svg_head(width, height, u):
    s, pg = u['scalars'], u['probe_gradient']
    return [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-labelledby="trpo-hero-title trpo-hero-desc" font-family="{FONT}">',
            '<title id="trpo-hero-title">A step measured in behavior</title>',
            f'<desc id="trpo-hero-desc">Update 24 of the recorded run. Left: the Acrobot swinging its tip above the goal line. Right: the real KL to the old policy for steps of growing length along TRPO\u2019s direction and along the plain gradient. At the length of TRPO\u2019s step the KL is {f(s["kl"], 2)} along its direction and {f(pg["equal_norm"]["kl"], 3)} along the plain gradient; the bound is 0.01.</desc>',
            f'<rect width="{width}" height="{height}" fill="#ffffff"/>']


def build(media):
    u, th1, th2, t = load(media)
    out = svg_head(1200, 420, u)
    acrobot_panel(out.append, u, th1, th2, t, 40, 46, 335, 215, 252, 92, (19, 15, 14), caption_y=380)
    kl_panel(out.append, u, 560, 92, 600, 250, (19, 15, 14, 13))
    return '\n'.join(out + ['</svg>'])


def build_mobile(media):
    """The same two panels stacked at 720 x 900, with type sized for a phone screen."""
    u, th1, th2, t = load(media)
    out = svg_head(720, 900, u)
    acrobot_panel(out.append, u, th1, th2, t, 40, 56, 640, 360, 296, 106, (34, 0, 26))
    kl_panel(out.append, u, 120, 610, 560, 230, (32, 0, 24, 24), compact=True)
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
