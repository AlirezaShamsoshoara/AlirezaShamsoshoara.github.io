"""Shared media helpers for RL From Zero posts: GIFs with exact accent colors, and videos.

GIFs use a per-frame adaptive palette with the articles' accent colors reserved, so
blue, green and ochre stay exact. Videos are encoded from a numbered image sequence
at a fixed frame rate, each still linked for exactly its hold, so every hold must be
a whole number of frames.
"""
import json
import subprocess

from PIL import Image

ACCENTS = [(255, 255, 255), (29, 39, 51), (86, 97, 110), (65, 77, 90), (35, 86, 168), (57, 117, 77), (153, 100, 24), (213, 219, 226),
           (183, 193, 204), (234, 237, 241), (238, 243, 251), (111, 74, 16), (47, 101, 69), (23, 63, 120), (125, 147, 178), (141, 153, 166)]


def even(image):
    w, h = image.size
    if w % 2 or h % 2:
        canvas = Image.new('RGB', (w + w % 2, h + h % 2), 'white')
        canvas.paste(image, (0, 0))
        return canvas
    return image


def quantize(frame):
    adaptive = frame.quantize(colors=256 - len(ACCENTS), method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).getpalette()[: (256 - len(ACCENTS)) * 3]
    palette = [c for rgb in ACCENTS for c in rgb] + adaptive
    holder = Image.new('P', (1, 1))
    holder.putpalette(palette + [0] * (768 - len(palette)))
    return frame.quantize(palette=holder, dither=Image.Dither.NONE)


def write_gif(frames, durations, path, scale=0.5):
    small = [f.resize((round(f.width * scale), round(f.height * scale)), Image.LANCZOS) for f in frames]
    paletted = [quantize(f) for f in small]
    paletted[0].save(path, save_all=True, append_images=paletted[1:], duration=durations, loop=0, optimize=False, disposal=1)


def write_videos(frames, durations, stem, workdir, fps=50):
    workdir.mkdir(parents=True, exist_ok=True)
    count = 0
    for i, (frame, ms) in enumerate(zip(frames, durations)):
        assert ms * fps % 1000 == 0, f'hold {ms} ms is not a whole number of frames'
        still = workdir / f'still-{i:04d}.png'
        even(frame).save(still)
        for _ in range(ms * fps // 1000):
            (workdir / f'seq-{count:06d}.png').symlink_to(still.name)
            count += 1
    source = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-framerate', str(fps), '-i', str(workdir / 'seq-%06d.png')]
    color = ['-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-map_metadata', '-1']
    scale = ['-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p']
    subprocess.run(source + scale + ['-c:v', 'libx264', '-preset', 'slow', '-crf', '18', *color, '-movflags', '+faststart', f'{stem}.mp4'], check=True)
    subprocess.run(source + scale + ['-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '30', '-row-mt', '1', *color, f'{stem}.webm'], check=True)
    return count


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,width,height,pix_fmt,color_range,color_space:format=duration',
                          '-of', 'json', str(path)], capture_output=True, text=True, check=True).stdout
    data = json.loads(out)
    stream = data['streams'][0]
    return {'codec': stream['codec_name'], 'size': [stream['width'], stream['height']], 'pix_fmt': stream['pix_fmt'], 'color_range': stream.get('color_range'),
            'color_space': stream.get('color_space'), 'duration_s': round(float(data['format']['duration']), 3)}
