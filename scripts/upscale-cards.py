#!/usr/bin/env python3
"""Card media for work 04 (Puerto Marina) and 05 (Yin Yang) in both card shapes.

    ~/tools/kings-venv/bin/python -I scripts/upscale-cards.py [out_dir]

There are no originals of these two on hand, only the 540 x 676 card loops
in public/works, and the wide card shows a 540 x 360 band of them. So:

- 05 is an AI visualisation (labelled AI on the site): Real-ESRGAN
  (realesr-animevideov3, x4, local, read from ~/tools/upscale-models) makes
  its edges clean again.
- 04 is real FPV footage, and the same model paints it like a cartoon. It
  gets a light denoise, lanczos and a mild unsharp instead: softer, but true.

Replace both with cuts from the original footage when it turns up.
Needs torch and spandrel (the kings venv has them), ffmpeg and cwebp.
"""
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WORKS = ROOT / 'public' / 'works'
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'public' / 'v2'
MODEL = Path.home() / 'tools' / 'upscale-models' / 'realesr-animevideov3.pth'


def run(args, **kw):
    return subprocess.run(args, check=True, **kw)


def probe(src):
    out = run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
               'stream=width,height,r_frame_rate', '-of', 'csv=p=0', str(src)], capture_output=True, text=True)
    w, h, rate = out.stdout.strip().split(',')
    return int(w), int(h), rate


def encode_args(dest):
    return ['-an', '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', '20',
            '-maxrate', '5M', '-bufsize', '10M', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(dest)]


def cover(video, dest):
    png = dest.with_suffix('.png')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(video), '-frames:v', '1', str(png)])
    run(['cwebp', '-quiet', '-q', '84', str(png), '-o', str(dest)])
    png.unlink()


def shapes(n, src_filter, src_w, src_h, rate, frames_in, wide=(1080, 720)):
    """Write card-<n>-tall (1080 x 1350) and card-<n>-wide (the middle 3:2 band) from one filtered stream."""
    band = src_w * 2 // 3
    ww, wh = wide
    for shape, vf in (
        ('tall', f'{src_filter}scale=1080:1350:flags=lanczos'),
        ('wide', f'{src_filter}crop={src_w}:{band}:0:({src_h}-{band})/2,scale={ww}:{wh}:flags=lanczos'),
    ):
        dest = OUT / f'card-{n}-{shape}.mp4'
        frames_in(['ffmpeg', '-loglevel', 'error', '-y', *rate, '-vf', vf.strip(','), *encode_args(dest)])
        cover(dest, OUT / f'card-{n}-{shape}.webp')


def marina():
    src = WORKS / '04-marina-loop.mp4'
    w, h, _ = probe(src)
    shapes('04', 'hqdn3d=1.5:1.5:3:3,scale=iw*2:ih*2:flags=lanczos,unsharp=5:5:0.6:5:5:0,', w * 2, h * 2, ['-i', str(src)],
           lambda args: run(args))


def yinyang():
    import numpy as np
    import spandrel
    import torch

    src = WORKS / '05-yinyang-loop.mp4'
    w, h, fps = probe(src)
    dev = 'mps' if torch.backends.mps.is_available() else 'cpu'
    model = spandrel.ModelLoader().load_from_file(str(MODEL)).model.to(dev).eval().half()
    raw = run(['ffmpeg', '-v', 'error', '-i', str(src), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
              capture_output=True).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)
    big = []
    with torch.no_grad():
        for fr in frames:
            x = torch.from_numpy(fr.copy()).to(dev).permute(2, 0, 1).unsqueeze(0).half() / 255
            y = (model(x).clamp(0, 1) * 255).round().byte().squeeze(0).permute(1, 2, 0).cpu().numpy()
            big.append(y.tobytes())
    W, H = w * 4, h * 4

    def feed(args):
        # The raw upscaled frames go in on stdin, once per output shape.
        p = subprocess.Popen(args, stdin=subprocess.PIPE)
        for b in big:
            p.stdin.write(b)
        p.stdin.close()
        if p.wait():
            sys.exit('ffmpeg failed')

    # Four times the pixels: the wide band can be full card size here.
    shapes('05', '', W, H, ['-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', fps, '-i', '-'], feed,
           wide=(1620, 1080))


if __name__ == '__main__':
    if not MODEL.exists():
        sys.exit(f'missing model: {MODEL}')
    OUT.mkdir(parents=True, exist_ok=True)
    marina()
    yinyang()
    for f in sorted(OUT.glob('card-0[45]-*')):
        print(f'{f.name}: {os.path.getsize(f) / 1e6:.2f} MB')
