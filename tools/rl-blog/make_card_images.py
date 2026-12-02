#!/usr/bin/env python3
"""Card images for the blog's post lists, cut from each post's real agent GIF.

Each card is one unedited frame of the GIF the post already shows: the moment the agent's
first episode ends (the first frame the GIF holds for at least 300 ms), at 600 x 400, which
the cards display at about half size. Wide frames are cropped (LunarLander loses its text
banner); square frames are centered on white so the whole environment stays visible.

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
