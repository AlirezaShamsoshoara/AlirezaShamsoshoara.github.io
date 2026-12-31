#!/usr/bin/env python3
"""Card images for the blog's post lists, cut from each post's real agent GIF.

Each card is one unedited frame of the GIF the post already shows: the moment the agent's
first episode ends (the first frame the GIF holds for at least 300 ms), at 600 x 400, which
the cards display at about half size. Wide frames are cropped (LunarLander loses its text
banner); square frames are centered on white so the whole environment stays visible, or cropped to
their drawn content when the scene is mostly empty (Acrobot).

Usage: make_card_images.py [--root <blog repo>]
"""
import argparse
import hashlib
import pathlib

from PIL import Image, ImageSequence

W, H = 600, 400
CARDS = [
    # (source GIF, output PNG, how to fit it into 600 x 400)
    ('assets/media/rl/qlearning/frozenlake-8x8.gif', 'assets/media/rl/qlearning/qlearning-card.png', 'pad'),
    ('assets/media/rl/dqn/mountaincar-dqn.gif', 'assets/media/rl/dqn/dqn-card.png', 'exact'),
    ('assets/media/rl/a3c/lunarlander-a3c.gif', 'assets/media/rl/a3c/a3c-card.png', 'below-banner'),
    ('assets/media/rl/trpo/acrobot-trpo.gif', 'assets/media/rl/trpo/trpo-card.png', 'crop-to-content'),
    ('assets/media/rl/ppo/cartpole-ppo.gif', 'assets/media/rl/ppo/ppo-card.png', 'exact'),
]


def first_hold(path):
    im = Image.open(path)
    for i, frame in enumerate(ImageSequence.Iterator(im)):
        if frame.info.get('duration', 0) >= 300:
            return i, frame.convert('RGB')
    raise ValueError(f'{path}: no held frame')


def fit(frame, how):
    if how == 'exact':
        assert frame.size == (W, H), frame.size
        return frame
    if how == 'pad':
        scale = min(W / frame.width, H / frame.height)
        small = frame.resize((round(frame.width * scale), round(frame.height * scale)), Image.LANCZOS)
        card = Image.new('RGB', (W, H), 'white')
        card.paste(small, ((W - small.width) // 2, (H - small.height) // 2))
        return card
    if how == 'below-banner':
        # The banner is a dark navy strip with text over a pure black sky: drop every row above the sky.
        px = frame.load()
        top = next(y for y in range(frame.height) if all(px[x, y] == (0, 0, 0) for x in range(0, frame.width, 7)))
        assert frame.width == W and frame.height - top >= H, (frame.size, top)
        return frame.crop((0, top, W, top + H))
    if how == 'crop-to-content':
        # Crop the frame, unedited, to its drawn content (the Acrobot and its goal line) at 3:2 with a margin.
        px = frame.load(); w, h = frame.size
        ink = [(x, y) for y in range(0, h, 2) for x in range(0, w, 2) if sum(px[x, y]) < 720]
        x0, x1 = min(p[0] for p in ink), max(p[0] for p in ink); y0, y1 = min(p[1] for p in ink), max(p[1] for p in ink)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        bw = max(x1 - x0, (y1 - y0) * 1.5) * 1.3; bh = bw / 1.5
        box = (int(cx - bw / 2), int(cy - bh / 2), int(cx + bw / 2), int(cy + bh / 2))
        canvas = Image.new('RGB', (box[2] - box[0], box[3] - box[1]), 'white')
        canvas.paste(frame.crop((max(0, box[0]), max(0, box[1]), min(w, box[2]), min(h, box[3]))), (max(0, -box[0]), max(0, -box[1])))
        return canvas.resize((W, H), Image.LANCZOS)
    raise ValueError(how)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root', type=pathlib.Path, default=pathlib.Path(__file__).resolve().parents[2])
    a = p.parse_args()
    for src, out, how in CARDS:
        index, frame = first_hold(a.root / src)
        card = fit(frame, how)
        card.save(a.root / out, optimize=True)
        digest = hashlib.sha256((a.root / src).read_bytes()).hexdigest()[:12]
        print(f'{out}: frame {index} of {src} (sha256 {digest}), {how}, {card.size}, {(a.root / out).stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
