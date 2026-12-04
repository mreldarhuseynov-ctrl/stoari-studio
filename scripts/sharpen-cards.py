#!/usr/bin/env python3
"""The four work cards of the home page, sized for retina screens, plus the frames of 04 and 05.

    ~/tools/kings-venv/bin/python -I scripts/sharpen-cards.py ["<folder 'STOARI — лучшие видео'>"] [out_dir] [--02 ...]

--02, --03, --04, --05 rebuild only the cards named.

The desktop card is up to 66rem wide, about 2100 device pixels on a retina
laptop. Robert saw the cards go soft (4 Dec 2026): Villa Alfa came from 1080
and 1620 pixels across, Puerto Marina and Yin Yang from 540 px loops with no
originals left. Those two were replaced, on Eldar's word, by the FPV villa
flight (1080p) and La Perdiz (a 4K visualisation). A frame from a source
smaller than the card is cut at its native size, scaled up two ways, and the
two are mixed:

- Real-ESRGAN (realesr-animevideov3, x4, local, read from
  ~/tools/upscale-models), then lanczos down to the card size: crisp edges;
- lanczos with a light unsharp mask: true texture, no painted look.

A 4K frame is only scaled down. Output: public/v2/card-0N-wide (2160 x 1440)
and card-0N-tall (1200 x 1500), mp4 and webp poster. For 04 and 05 it also
writes public/works/0N-<name>: the four 4:5 frames of the project window
(-a to -d) and the cover and loop the first layout reads.
Needs torch, spandrel, numpy and Pillow (the kings venv has them), ffmpeg
and cwebp.
"""
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
import spandrel
import torch
from PIL import Image, ImageFilter

ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = Path(ARGS[0]) if ARGS else Path.home() / 'Desktop' / 'STOARI — лучшие видео'
OUT = Path(ARGS[1]) if len(ARGS) > 1 else Path(__file__).resolve().parent.parent / 'public' / 'v2'
MODEL = Path.home() / 'tools' / 'upscale-models' / 'realesr-animevideov3.pth'
FPS = 30
MIX = 0.55  # share of the Real-ESRGAN frame in the mix

FILES = {
    'alfa': '1 Виллы/Villa Alfa — полный тур (3 мин).mp4',
    'alfashort': '1 Виллы/Villa Alfa — короткий (вертикальное).mp4',
    'fpv': '2 FPV и дрон/FPV Villa — пролёт дроном.mov',
    'perdiz': '3 Стройка/La Perdiz — Benahavís 4K.mp4',
}
WORKS = OUT.parent / 'works'
WIDE, TALL = (2160, 1440), (1200, 1500)
# Native cut per shape (w, h in source pixels) and the shots: (source, start, seconds, x, y).
CARDS = {
    # The garage at dusk, the door opens at night on the car. Upright 1080 x 1920 source.
    '02': {
        'cover': ('alfashort', 12.60),
        'wide': ((1080, 720), [('alfashort', 11.20, 2.20, 0.5, 0.5)]),
        'tall': ((1080, 1350), [('alfashort', 11.20, 2.20, 0.5, 0.45)]),
    },
    # Living room, principal bedroom, indoor pool: the daylight shots of the 1080p tour.
    '03': {
        'cover': ('alfa', 50.30),
        'wide': ((1620, 1080), [('alfa', 49.80, 1.00, 0.5, 0.5), ('alfa', 72.40, 1.00, 0.5, 0.5),
                                ('alfa', 138.10, 1.00, 0.5, 0.5)]),
        'tall': ((864, 1080), [('alfa', 49.80, 1.00, 0.55, 0.5), ('alfa', 72.40, 1.00, 0.6, 0.5),
                               ('alfa', 138.10, 1.00, 0.5, 0.5)]),
    },
    # The FPV flight comes in over the pool at midday. Its 3D room names are
    # burned into the film, so every frame here is taken between them.
    '04': {
        'cover': ('fpv', 1.50),
        'wide': ((1620, 1080), [('fpv', 0.30, 3.00, 0.5, 0.5)]),
        'tall': ((864, 1080), [('fpv', 0.30, 3.00, 0.6, 0.5)]),
        'name': 'fpv-villa',
        'frames': [('fpv', 1.50, 0.6), ('fpv', 20.50, 0.6), ('fpv', 34.50, 0.5), ('fpv', 73.00, 0.45)],
    },
    # La Perdiz at sunset from the air. The first two shots of the film carry
    # cars on the road, so nothing is taken before 6.6 s.
    '05': {
        'cover': ('perdiz', 12.50),
        'wide': ((3240, 2160), [('perdiz', 11.90, 2.70, 0.5, 0.5)]),
        'tall': ((1728, 2160), [('perdiz', 11.90, 2.70, 0.45, 0.5)]),
        'name': 'la-perdiz',
        'frames': [('perdiz', 8.00, 0.55), ('perdiz', 13.00, 0.45), ('perdiz', 19.50, 0.5), ('perdiz', 28.00, 0.5)],
    },
}

dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
model = spandrel.ModelLoader().load_from_file(str(MODEL)).model.to(dev).eval().half()


def frames(src, start, count, w, h, x, y):
    """Yield `count` RGB frames of the native w x h cut, as numpy arrays."""
    vf = (f'fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,'
          f'crop={w}:{h}:(iw-{w})*{x}:(ih-{h})*{y}')
    p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-ss', f'{start:.3f}', '-i', str(SRC / FILES[src]),
                          '-an', '-vf', vf, '-frames:v', str(count), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         stdout=subprocess.PIPE)
    size = w * h * 3
    for _ in range(count):
        buf = p.stdout.read(size)
        if len(buf) < size:
            break
        yield np.frombuffer(buf, np.uint8).reshape(h, w, 3)
    p.stdout.close()
    p.wait()


def sharpen(frame, tw, th):
    """One native frame -> the tw x th card frame, Real-ESRGAN and lanczos mixed."""
    im = Image.fromarray(frame)
    if im.width >= tw:
        return im.resize((tw, th), Image.LANCZOS)
    soft = im.resize((tw, th), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    x = torch.from_numpy(frame.copy()).to(dev).permute(2, 0, 1).unsqueeze(0).half() / 255
    with torch.no_grad():
        y = (model(x).clamp(0, 1) * 255).round().byte().squeeze(0).permute(1, 2, 0).cpu().numpy()
    crisp = Image.fromarray(y).resize((tw, th), Image.LANCZOS)
    return Image.blend(soft, crisp, MIX)


def card(n, shape):
    spec = CARDS[n]
    (w, h), shots = spec[shape]
    tw, th = WIDE if shape == 'wide' else TALL
    # Phones get the lighter encode: the tall card is smaller and often on mobile data.
    crf, rate = ('18', 12) if shape == 'wide' else ('20', 7)
    dest = OUT / f'card-{n}-{shape}.mp4'
    enc = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
                            '-s', f'{tw}x{th}', '-r', str(FPS), '-i', '-', '-an', '-vf', 'format=yuv420p',
                            '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', crf,
                            '-x264-params', 'aq-mode=3', '-maxrate', f'{rate}M', '-bufsize', f'{rate * 2}M', '-g', '60',
                            '-movflags', '+faststart', str(dest)], stdin=subprocess.PIPE)
    for src, start, dur, x, y in shots:
        for f in frames(src, start, round(dur * FPS), w, h, x, y):
            enc.stdin.write(sharpen(f, tw, th).tobytes())
    enc.stdin.close()
    enc.wait()
    # The poster is the cover moment, cut and sharpened the same way.
    src, t = spec['cover']
    x, y = shots[0][3], shots[0][4]
    first = next(frames(src, t, 1, w, h, x, y))
    png = OUT / f'card-{n}-{shape}.png'
    sharpen(first, tw, th).save(png)
    subprocess.run(['cwebp', '-quiet', '-q', '88', str(png), '-o', str(OUT / f'card-{n}-{shape}.webp')], check=True)
    png.unlink()
    print(dest.name, f'{tw}x{th}', f'{dest.stat().st_size / 1e6:.1f} MB', flush=True)


def native(src, w_cap):
    """The 4:5 cut, in source pixels, of a frame at most w_cap wide."""
    h = 2160 if src == 'perdiz' else 1080
    return min(w_cap, h * 4 // 5), h


def works(n):
    """The project window frames, and the cover and loop of the first layout."""
    spec = CARDS[n]
    name = spec['name']
    w, h = native(spec['frames'][0][0], 10_000)
    for letter, (src, t, x) in zip('abcd', spec['frames']):
        f = next(frames(src, t, 1, w, h, x, 0.5))
        png = WORKS / f'{n}-{name}-{letter}.png'
        sharpen(f, 900, 1125).save(png)
        subprocess.run(['cwebp', '-quiet', '-q', '84', str(png), '-o', str(png.with_suffix('.webp'))], check=True)
        png.unlink()
    (sw, sh), shots = spec['tall']
    src, start, dur, x, y = shots[0]
    f = next(frames(*spec['cover'], 1, sw, sh, x, y))
    png = WORKS / f'{n}-{name}.png'
    sharpen(f, 720, 900).save(png)
    subprocess.run(['cwebp', '-quiet', '-q', '84', str(png), '-o', str(png.with_suffix('.webp'))], check=True)
    png.unlink()
    vf = (f'fps={FPS},scale={sw}:{sh}:force_original_aspect_ratio=increase:flags=lanczos,'
          f'crop={sw}:{sh}:(iw-{sw})*{x}:(ih-{sh})*{y},scale=720:900:flags=lanczos,format=yuv420p')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{start:.3f}', '-i', str(SRC / FILES[src]), '-an',
                    '-vf', vf, '-frames:v', str(round(dur * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '23',
                    '-movflags', '+faststart', str(WORKS / f'{n}-{name}-loop.mp4')], check=True)
    print(f'works/{n}-{name}: 4 frames, cover, loop', flush=True)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    WORKS.mkdir(parents=True, exist_ok=True)
    only = [a[2:] for a in sys.argv[1:] if a.startswith('--') and a[2:] in CARDS]
    for n in only or CARDS:
        for shape in ('wide', 'tall'):
            card(n, shape)
        if 'frames' in CARDS[n]:
            works(n)
