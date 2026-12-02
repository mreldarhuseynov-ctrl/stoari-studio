#!/usr/bin/env python3
"""Build the hero montage, its phone cut, the About loop and the work card media.

    python3 scripts/make-montage.py "<folder 'STOARI — лучшие видео'>" [out_dir] [--cards]

--cards rebuilds only the card media (seconds instead of minutes).

Only real footage goes in: our FPV flight, the Benalmádena apartment, the
roadster and three moments of Villa Alfa (the pool by the sofas, the glass
stair, the evening). No AI shots, so the hero needs no AI label; no
third-party title cards; no close-up of a badge and never the dealer's
number plate on the roadster (it reads RYAN MILLE: legible at 4.4-4.7, 19.3,
22.6, 26.0+ and 36.9 s); no 3D captions from the FPV film. Every shot is cut to an exact frame count at 30 fps, so the edit lands
on the same frames every time it is rebuilt. Output goes to public/v2/ (kept
out of git like public/films/; rebuild it with this script).

Cards 04 and 05 have no originals on hand: scripts/upscale-cards.py makes
them from the 540 px loops in public/works.
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = Path(ARGS[0]) if ARGS else Path.home() / 'Desktop' / 'STOARI — лучшие видео'
OUT = Path(ARGS[1]) if len(ARGS) > 1 else Path(__file__).resolve().parent.parent / 'public' / 'v2'
FPS = 30

FILES = {
    'alfa': '1 Виллы/Villa Alfa — полный тур (3 мин).mp4',
    'alfashort': '1 Виллы/Villa Alfa — короткий (вертикальное).mp4',
    'benal': '1 Виллы/Villa — день и ночь.mov',  # the Benalmádena apartment
    'fpv': '2 FPV и дрон/FPV Villa — пролёт дроном.mov',
    'sl': '4 Машины/Mercedes SL — Ryan Mille.mp4',
}

# (source, start s, output s, speed, effects[, x]). Effects: 'punch' = quick
# push-in on the cut, 'flash' = the cut lands on a white flash, 'out' = the
# shot ends on white (pair it with 'flash' on the next shot). x is where the
# crop sits across the frame when the output is narrower than the source
# (0 = left edge, 1 = right edge, default the middle).
WIDE = [
    ('fpv', 0.40, 1.10, 2.0, ''),            # FPV dive over the villa and its pool
    ('benal', 0.50, 0.60, 1.5, 'punch'),     # the white terraces from the air
    ('sl', 4.80, 0.60, 1.25, ''),            # a blur, then the car far ahead under the palms
    ('alfa', 4.30, 0.50, 1.0, 'punch'),      # pool water from above
    ('fpv', 4.40, 1.10, 2.0, ''),            # FPV up the steps and in through the house
    ('benal', 4.50, 0.55, 1.5, ''),          # living room and kitchen
    ('sl', 14.35, 0.50, 1.0, ''),            # the car passes close
    ('alfa', 20.30, 0.95, 1.25, ''),         # along the sofas, the pool beside them
    ('benal', 7.30, 0.40, 1.0, 'punch'),     # the painting
    ('benal', 8.15, 0.40, 1.0, ''),          # the purple sofa
    ('fpv', 11.00, 0.55, 1.5, ''),           # FPV through the living room
    ('sl', 27.75, 0.50, 1.0, 'punch'),       # along the open roof
    ('benal', 17.05, 0.60, 1.0, ''),         # the fireplace
    ('alfa', 34.10, 0.80, 1.25, ''),         # the glass stair
    ('sl', 25.30, 0.45, 1.0, ''),            # chasing it down the cypress road
    ('benal', 13.70, 1.05, 2.0, ''),         # the balcony, a whip, the living room
    ('fpv', 22.40, 1.10, 2.0, ''),           # FPV out through the doors to the terrace
    ('sl', 30.80, 0.55, 1.0, 'punch'),       # far down the cypress road
    ('benal', 34.60, 0.60, 1.25, ''),        # the coast from the air
    ('fpv', 32.20, 0.50, 1.5, ''),           # FPV into the bedroom
    ('benal', 20.35, 0.40, 1.0, ''),         # a bedroom
    ('sl', 32.20, 0.30, 1.0, ''),            # side on, a blur
    ('benal', 40.20, 0.90, 2.0, ''),         # the roof terrace, two whips, the hot tub
    ('sl', 32.60, 0.45, 1.0, 'punch'),       # the headlight
    ('benal', 37.75, 0.40, 1.0, ''),         # the roof bar
    ('sl', 21.40, 0.50, 1.5, ''),            # the road from the air
    ('benal', 48.60, 0.70, 1.5, 'out'),      # the terraces from the air
    # Into the night.
    ('fpv', 39.60, 1.20, 1.5, 'flash'),      # FPV over the villa by day, the same view at night
    ('alfa', 155.80, 0.65, 1.0, ''),         # dusk, pink light
    ('fpv', 45.00, 0.70, 1.5, 'punch'),      # the pool lit at night
    ('alfa', 162.55, 0.55, 1.0, ''),         # straight down, lights on
    ('fpv', 48.40, 0.60, 1.5, ''),           # inside, evening light
    ('alfa', 163.50, 1.60, 1.0, ''),         # the villa at night
]

TALL = [
    ('fpv', 0.40, 1.10, 2.0, '', 0.55),
    ('sl', 4.80, 0.60, 1.25, '', 0.5),
    ('alfa', 20.30, 0.95, 1.25, '', 0.6),
    ('fpv', 4.40, 1.10, 2.0, '', 0.5),
    ('benal', 17.05, 0.60, 1.0, 'punch', 0.5),
    ('alfa', 34.10, 0.80, 1.25, '', 0.7),
    ('sl', 25.30, 0.40, 1.0, '', 0.5),
    ('benal', 8.15, 0.40, 1.0, 'punch', 0.45),
    ('fpv', 11.00, 0.55, 1.5, '', 0.5),
    ('sl', 14.35, 0.50, 1.0, '', 0.75),
    ('benal', 13.70, 1.05, 2.0, '', 0.5),
    ('sl', 30.80, 0.55, 1.0, 'punch', 0.5),
    ('benal', 40.20, 0.90, 2.0, '', 0.6),
    ('benal', 34.60, 0.60, 1.25, 'out', 0.5),
    ('fpv', 39.60, 1.20, 1.5, 'flash', 0.5),
    ('alfa', 155.80, 0.65, 1.0, '', 0.55),
    ('fpv', 45.00, 0.70, 1.5, 'punch', 0.45),
    ('alfa', 162.55, 0.55, 1.0, '', 0.45),
    ('alfa', 163.50, 1.50, 1.0, '', 0.45),
]

# Calm and sharp: real speed, no whips, crossfaded.
ABOUT = [
    ('fpv', 0.40, 2.40, 1.0, ''),     # FPV over the villa
    ('benal', 4.40, 2.20, 1.0, ''),   # living room and kitchen
    ('alfa', 20.30, 2.20, 1.0, ''),   # the pool and the sofas
    ('benal', 48.60, 2.40, 1.0, ''),  # the terraces from the air
    ('benal', 34.55, 1.40, 1.0, ''),  # the coast
]


def run(args):
    subprocess.run(args, check=True)


def segment(src, start, dur, speed, fx, w, h, dest, x=0.5, y=0.5, grade=True):
    frames = round(dur * FPS)
    chain = [f'setpts=(PTS-STARTPTS)/{speed}', f'fps={FPS}',
             f'scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos',
             f'crop={w}:{h}:(iw-{w})*{x}:(ih-{h})*{y}']
    if 'punch' in fx:
        # 1.07 → 1.0 over the first 9 frames, eased out.
        z = "if(lte(on,9),1+0.07*pow(1-on/9,2),1)"
        chain.append(f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={w}x{h}:fps={FPS}")
    if grade:
        chain.append('eq=contrast=1.035:saturation=1.05')
    if 'flash' in fx:
        chain.append('fade=t=in:st=0:d=0.2:color=white')
    if 'out' in fx:
        chain.append(f'fade=t=out:st={(frames - 3) / FPS:.4f}:d={3 / FPS:.4f}:color=white')
    chain.append('format=yuv420p')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{start:.3f}', '-t', f'{dur * speed + 0.5:.3f}',
         '-i', str(SRC / FILES[src]), '-an', '-vf', ','.join(chain), '-frames:v', str(frames),
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '10', str(dest)])


def concat(parts, dest):
    listing = dest.with_suffix('.txt')
    listing.write_text(''.join(f"file '{p}'\n" for p in parts))
    run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(listing),
         '-c', 'copy', str(dest)])
    return dest


def build(shots, w, h, name, tmp):
    parts = []
    for i, (src, start, dur, speed, fx, *x) in enumerate(shots):
        dest = tmp / f'{name}-{i:02d}.mp4'
        segment(src, start, dur, speed, fx, w, h, dest, x=x[0] if x else 0.5)
        parts.append(dest)
    return concat(parts, tmp / f'{name}-master.mp4')


def encode(master, dest, w, h, crf, maxrate):
    # Fast cuts are expensive; the cap keeps the 1080p hero near 12 MB.
    run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(master), '-an',
         '-vf', f'scale={w}:{h}:flags=lanczos,format=yuv420p',
         '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', str(crf),
         '-maxrate', maxrate, '-bufsize', f"{float(maxrate[:-1]) * 2:g}M",
         '-g', '60', '-movflags', '+faststart', str(dest)])


def poster(master, dest, w, h, t=0.4):
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t}', '-i', str(master), '-frames:v', '1',
         '-vf', f'scale={w}:{h}:flags=lanczos', '-q:v', '3', str(dest)])


def about(tmp):
    """Five calm shots, crossfaded, for the About block."""
    parts = []
    for i, (src, start, dur, speed, fx) in enumerate(ABOUT):
        dest = tmp / f'about-{i:02d}.mp4'
        segment(src, start, dur, speed, fx, 1920, 1080, dest)
        parts.append(dest)
    xf = 0.5
    inputs = sum((['-i', str(p)] for p in parts), [])
    graph, last, offset = [], '[0:v]', 0.0
    for i in range(1, len(parts)):
        offset += ABOUT[i - 1][2] - xf
        out = f'[x{i}]'
        graph.append(f'{last}[{i}:v]xfade=transition=fade:duration={xf}:offset={offset:.3f}{out}')
        last = out
    master = tmp / 'about-master.mp4'
    run(['ffmpeg', '-loglevel', 'error', '-y', *inputs, '-filter_complex', ';'.join(graph),
         '-map', last, '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '10', '-pix_fmt', 'yuv420p',
         str(master)])
    encode(master, OUT / 'about-loop.mp4', 1920, 1080, 22, '5M')
    poster(master, OUT / 'about-poster.jpg', 1920, 1080, t=0.3)


def still(src, t, vf, dest):
    """One frame as WebP. This ffmpeg has no WebP encoder: PNG first, then cwebp (Homebrew `webp`)."""
    png = dest.with_suffix('.png')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t:.3f}', '-i', str(src), '-frames:v', '1',
         '-vf', vf, str(png)])
    run(['cwebp', '-quiet', '-q', '84', str(png), '-o', str(dest)])
    png.unlink()


# Work cards come in two shapes: 3:2 on wide screens and 4:5 on phones (the
# CSS switches at 767 px), each cut from the full-size source so neither is
# stretched. (source, start, seconds, x, y) per shot; one shape per row.
CARDS = {
    # The garage at dusk, the door opens at night on the car, dusk again.
    # The source is upright 1080 x 1920, so the wide shape is a band across it.
    '02': {
        'cover': ('alfashort', 12.60),
        'wide': (1080, 720, [('alfashort', 11.20, 2.20, 0.5, 0.5)]),
        'tall': (1080, 1350, [('alfashort', 11.20, 2.20, 0.5, 0.45)]),
    },
    # Living room, principal bedroom, indoor pool: the daylight shots of the tour.
    '03': {
        'cover': ('alfa', 50.30),
        'wide': (1620, 1080, [('alfa', 49.80, 1.00, 0.5, 0.5), ('alfa', 72.40, 1.00, 0.5, 0.5),
                              ('alfa', 138.10, 1.00, 0.5, 0.5)]),
        'tall': (864, 1080, [('alfa', 49.80, 1.00, 0.55, 0.5), ('alfa', 72.40, 1.00, 0.6, 0.5),
                             ('alfa', 138.10, 1.00, 0.5, 0.5)]),
    },
}


def cards(tmp):
    for n, card in CARDS.items():
        src, t = card['cover']
        for shape in ('wide', 'tall'):
            w, h, shots = card[shape]
            x, y = shots[0][3], shots[0][4]
            crop = f'scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h}:(iw-{w})*{x}:(ih-{h})*{y}'
            still(SRC / FILES[src], t, crop, OUT / f'card-{n}-{shape}.webp')
            parts = []
            for i, (s, start, dur, sx, sy) in enumerate(shots):
                dest = tmp / f'card-{n}-{shape}-{i}.mp4'
                segment(s, start, dur, 1.0, '', w, h, dest, x=sx, y=sy, grade=False)
                parts.append(dest)
            master = concat(parts, tmp / f'card-{n}-{shape}-master.mp4')
            encode(master, OUT / f'card-{n}-{shape}.mp4', w, h, 20, '5M')
    # Services, row 01 (content and social): the roadster down the cypress road.
    still(SRC / FILES['sl'], 25.60,
          'scale=1440:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1440:1080', OUT / 'svc-social.webp')


def main():
    if not shutil.which('ffmpeg'):
        sys.exit('ffmpeg is required')
    for key, rel in FILES.items():
        if not (SRC / rel).exists():
            sys.exit(f'missing source for {key}: {SRC / rel}')
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        cards(tmp)
        if '--cards' not in sys.argv:
            wide = build(WIDE, 1920, 1080, 'wide', tmp)
            encode(wide, OUT / 'hero-montage.mp4', 1920, 1080, 24, '4.5M')
            encode(wide, OUT / 'hero-montage-landscape.mp4', 1280, 720, 25, '2.2M')
            poster(wide, OUT / 'hero-montage-poster.jpg', 1920, 1080)
            tall = build(TALL, 1080, 1920, 'tall', tmp)
            encode(tall, OUT / 'hero-montage-portrait.mp4', 720, 1280, 25, '2.2M')
            poster(tall, OUT / 'hero-montage-poster-portrait.jpg', 720, 1280)
            about(tmp)
    for f in sorted(OUT.iterdir()):
        print(f'{f.name}: {f.stat().st_size / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
