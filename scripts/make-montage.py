#!/usr/bin/env python3
"""Build the hero montage, its phone cut, the About loop and clean card media.

    python3 scripts/make-montage.py "<folder 'STOARI — лучшие видео'>" [out_dir] [--cards]

--cards rebuilds only the card stills and loop (seconds instead of minutes).

Only real footage goes in: no AI shots (so the hero needs no AI label), no
third-party logos or title cards, no faces in close-up on a fast cut.
Every shot is cut to an exact frame count at 30 fps, so the edit lands on the
same frames every time it is rebuilt. Output goes to public/v2/ (kept out of
git like public/films/; rebuild it with this script).
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = Path(ARGS[0]) if ARGS else Path.home() / 'Desktop' / 'STOARI — лучшие видео'
OUT = Path(ARGS[1]) if len(ARGS) > 1 else Path(__file__).resolve().parent.parent / 'public' / 'v2'
WORKS = Path(__file__).resolve().parent.parent / 'public' / 'works'
FPS = 30

FILES = {
    'alfa': '1 Виллы/Villa Alfa — полный тур (3 мин).mp4',
    'nora': '1 Виллы/Villa Nora.mp4',
    'webster': '1 Виллы/Webster — Puente Romano.mp4',
    'daynight': '1 Виллы/Villa — день и ночь.mov',
    'fpv': '2 FPV и дрон/FPV Villa — пролёт дроном.mov',
    'sl': '4 Машины/Mercedes SL — Ryan Mille.mp4',
    'cinlento': '1 Виллы/Cin Lento — классическая вилла (вертикальное).mov',
    'alfashort': '1 Виллы/Villa Alfa — короткий (вертикальное).mp4',
    'ultimo': '2 FPV и дрон/Última llamada — FPV (вертикальное).mp4',
    'agent': '5 Агенты и AI-фильмы с сайта/Ignazio — агент.mp4',
}

# (source, start s, output s, speed, effects). Effects: 'punch' = quick push-in
# on the cut, 'flash' = the cut lands on a white flash, 'out' = the shot ends
# on white (pair it with 'flash' on the next shot).
WIDE = [
    ('alfa', 0.30, 1.60, 1.25, ''),          # the villa from the air, day
    ('nora', 11.40, 0.80, 1.0, 'punch'),     # the sea, sun on the water
    ('alfa', 4.30, 0.70, 1.0, ''),           # pool water
    ('nora', 14.90, 0.90, 1.0, 'punch'),     # the facade from below
    ('fpv', 1.00, 1.00, 2.0, ''),            # FPV over the drive, in
    ('alfa', 6.15, 0.70, 1.0, 'punch'),      # glass corridor
    ('alfa', 20.30, 0.90, 1.0, ''),          # terrace, pool, sun
    ('nora', 25.60, 0.70, 1.0, 'out'),       # the fire line
    ('alfa', 51.80, 0.50, 1.0, 'flash'),     # red flame, close
    ('nora', 9.55, 1.00, 1.0, 'punch'),      # palm and sea
    ('alfa', 34.10, 0.70, 1.0, ''),          # the stair
    ('nora', 39.90, 0.90, 1.0, 'punch'),     # top-down, the white house
    ('sl', 14.45, 0.55, 1.0, ''),            # the car passes, side on (no badge in frame)
    ('sl', 25.35, 0.80, 1.0, ''),            # chasing it down the cypress road
    ('alfa', 23.40, 0.80, 1.0, 'punch'),     # infinity pool
    ('daynight', 34.60, 0.80, 1.25, ''),     # the coast from the air
    ('alfa', 94.90, 0.60, 1.0, 'out'),       # gold tap, the bath
    ('alfa', 148.00, 0.90, 1.0, 'flash'),    # infinity pool at sunset
    ('alfa', 155.80, 0.70, 1.0, 'punch'),    # dusk, pink light
    ('alfa', 157.55, 0.60, 1.0, ''),         # blue hour, pool
    ('alfa', 162.55, 0.60, 1.0, 'punch'),    # straight down, lights on
    ('alfa', 163.50, 1.60, 1.0, ''),         # the villa at night
]

TALL = [
    ('alfashort', 8.55, 1.30, 1.0, ''),      # villa on the hill, from the air
    ('cinlento', 30.85, 0.80, 1.0, 'punch'), # pool from above
    ('alfashort', 9.85, 0.45, 1.0, ''),      # the living room
    ('ultimo', 17.80, 1.20, 1.6, ''),        # FPV through the house
    ('alfashort', 17.15, 0.75, 1.0, 'punch'),# the roof edge, sky
    ('cinlento', 11.10, 0.90, 1.0, ''),      # the pool and the house
    ('alfashort', 17.95, 0.80, 1.0, 'out'),  # blue hour terrace
    ('cinlento', 29.15, 0.80, 1.0, 'flash'), # the town from the air
    ('alfashort', 13.65, 0.55, 1.0, 'punch'),# straight down on the villas
    ('cinlento', 46.25, 0.60, 1.0, ''),      # bath, gold tap
    ('alfashort', 19.55, 0.45, 1.0, ''),     # glass on the table
    ('ultimo', 38.80, 0.90, 1.4, 'punch'),   # FPV, out to the pool
    ('cinlento', 37.55, 0.55, 1.0, ''),      # the mountain
    ('alfashort', 20.05, 0.70, 1.0, 'punch'),# the bar at night
    ('alfashort', 27.75, 1.35, 1.0, ''),     # the villa at night
]

ABOUT = [
    ('nora', 7.85, 1.90, 1.0, ''),
    ('nora', 21.65, 1.60, 1.0, ''),
    ('nora', 33.65, 2.50, 1.0, ''),
    ('nora', 41.55, 1.85, 1.0, ''),
]


def run(args):
    subprocess.run(args, check=True)


def segment(src, start, dur, speed, fx, w, h, dest):
    frames = round(dur * FPS)
    chain = [f'setpts=(PTS-STARTPTS)/{speed}', f'fps={FPS}',
             f'scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos', f'crop={w}:{h}']
    if 'punch' in fx:
        # 1.07 → 1.0 over the first 9 frames, eased out.
        z = "if(lte(on,9),1+0.07*pow(1-on/9,2),1)"
        chain.append(f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={w}x{h}:fps={FPS}")
    chain.append('eq=contrast=1.035:saturation=1.05')
    if 'flash' in fx:
        chain.append('fade=t=in:st=0:d=0.2:color=white')
    if 'out' in fx:
        chain.append(f'fade=t=out:st={(frames - 3) / FPS:.4f}:d={3 / FPS:.4f}:color=white')
    chain.append('format=yuv420p')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{start:.3f}', '-t', f'{dur * speed + 0.5:.3f}',
         '-i', str(SRC / FILES[src]), '-an', '-vf', ','.join(chain), '-frames:v', str(frames),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '12', str(dest)])


def build(shots, w, h, name, tmp):
    parts = []
    for i, (src, start, dur, speed, fx) in enumerate(shots):
        dest = tmp / f'{name}-{i:02d}.mp4'
        segment(src, start, dur, speed, fx, w, h, dest)
        parts.append(dest)
    listing = tmp / f'{name}.txt'
    listing.write_text(''.join(f"file '{p}'\n" for p in parts))
    master = tmp / f'{name}-master.mp4'
    run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(listing),
         '-c', 'copy', str(master)])
    return master


def encode(master, dest, w, h, crf, maxrate):
    # Fast cuts are expensive; the cap keeps a 1080p hero near 7 MB.
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(master), '-an',
         '-vf', f'scale={w}:{h}:flags=lanczos,format=yuv420p',
         '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', str(crf),
         '-maxrate', maxrate, '-bufsize', f"{float(maxrate[:-1]) * 2:g}M",
         '-g', '60', '-movflags', '+faststart', str(dest)])


def poster(master, dest, w, h, t=0.4):
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t}', '-i', str(master), '-frames:v', '1',
         '-vf', f'scale={w}:{h}:flags=lanczos', '-q:v', '3', str(dest)])


def about(tmp):
    """Four calm shots of Villa Nora, crossfaded, for the blur-to-sharp block."""
    parts = []
    for i, (src, start, dur, speed, fx) in enumerate(ABOUT):
        dest = tmp / f'about-{i:02d}.mp4'
        segment(src, start, dur, speed, fx, 1600, 900, dest)
        parts.append(dest)
    xf = 0.5
    inputs = sum((['-i', str(p)] for p in parts), [])
    graph, last, offset = [], '[0:v]', 0.0
    for i in range(1, len(parts)):
        offset += ABOUT[i - 1][2] - xf
        out = f'[x{i}]'
        graph.append(f'{last}[{i}:v]xfade=transition=fade:duration={xf}:offset={offset:.3f}{out}')
        last = out
    run(['ffmpeg', '-loglevel', 'error', '-y', *inputs, '-filter_complex', ';'.join(graph),
         '-map', last, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p',
         '-movflags', '+faststart', str(OUT / 'about-loop.mp4')])


def still(src, t, vf, dest):
    """One frame as WebP. This ffmpeg has no WebP encoder: PNG first, then cwebp (Homebrew `webp`)."""
    png = dest.with_suffix('.png')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t:.3f}', '-i', str(src), '-frames:v', '1',
         '-vf', vf, str(png)])
    run(['cwebp', '-quiet', '-q', '82', str(png), '-o', str(dest)])
    png.unlink()


def cards():
    """Card media without burned-in captions.

    The agent film runs a word caption across his chest in every shot, so its
    stills are cropped to stop above it (the caption sits at y 575-600 of 1280).
    The interiors loop cuts to a captioned agent at 2.5 s; the card keeps the
    three shots before that.
    """
    agent = SRC / FILES['agent']
    still(agent, 15.4, 'crop=720:540:0:20', OUT / 'agent-cover.webp')
    still(agent, 12.4, 'crop=720:540:0:20', OUT / 'agent-room.webp')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(WORKS / '03-alfa-interiors-loop.mp4'), '-t', '2.4',
         '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p',
         '-movflags', '+faststart', str(OUT / 'alfa-interiors-loop.mp4')])


def main():
    if not shutil.which('ffmpeg'):
        sys.exit('ffmpeg is required')
    for key, rel in FILES.items():
        if not (SRC / rel).exists():
            sys.exit(f'missing source for {key}: {SRC / rel}')
    OUT.mkdir(parents=True, exist_ok=True)
    cards()
    if '--cards' in sys.argv:
        return
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        wide = build(WIDE, 1920, 1080, 'wide', tmp)
        encode(wide, OUT / 'hero-montage.mp4', 1920, 1080, 27, '4M')
        encode(wide, OUT / 'hero-montage-landscape.mp4', 1280, 720, 27, '2.2M')
        poster(wide, OUT / 'hero-montage-poster.jpg', 1920, 1080)
        tall = build(TALL, 1080, 1920, 'tall', tmp)
        encode(tall, OUT / 'hero-montage-portrait.mp4', 720, 1280, 27, '2.2M')
        poster(tall, OUT / 'hero-montage-poster-portrait.jpg', 720, 1280)
        about(tmp)
    for f in sorted(OUT.iterdir()):
        print(f'{f.name}: {f.stat().st_size / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
