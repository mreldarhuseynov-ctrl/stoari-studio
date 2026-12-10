#!/usr/bin/env python3
"""Luxury-sector films, their work cards, and sharper previews for every film.

    python3 scripts/make-luxury-media.py [new] [cards] [previews] [id or card number ...]

new       four films added on 6 Dec 2026, two on 10 Dec (public/films: mp4, webp, -preview.mp4)
cards     work cards 07 and 08 (public/v2/card-0N-{wide,tall}.{mp4,webp}) and
          their four gallery frames (public/works/0N-*-{a..d}.webp)
what      the ten frames inside the pills of «What we film» (public/v2/what-*.webp)
previews  every <id>-preview.mp4 again at 960 x 540 (540 x 960 upright), cut
          from the full web export at the moment the old 360p preview showed

Sources are Robert's masters (T7 drive and the STOARI folder). End cards with
another company's logo are trimmed, the same rule as scripts/export-films.py:
«La entrega» stops before the dealer's end card (36.0 s on), the Marbella reel
before the unfinished logo plate (41.0 s on).
"""
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
FILMS = ROOT / 'public' / 'films'
V2 = ROOT / 'public' / 'v2'
WORKS = ROOT / 'public' / 'works'
# Film ids or card numbers after the step names limit the run to those.
STEPS = ('new', 'cards', 'previews', 'what')
ONLY = {a for a in sys.argv[1:] if a not in STEPS}
T7 = Path('/Volumes/T7/CLIENTES/STOARI')
SRC = {
    'entrega': Path.home() / 'STOARI/video-personali-robert-higgsfield/16-ryan-mille-storia-sl/La-consegna/scena-22-dialogo-1080/Ryan-Mille-La-Consegna-4K-Dialogo.mp4',
    'costa': T7 / 'IA GENERAL/COLOR PORSCHE.mp4',
    'reel': T7 / 'REEL01-car/export/REEL01-STOARI completo4k.mp4',
    'frizione': T7 / 'IA GENERAL/COLOR LAMBORGHINI v33.mp4',
    'revuelto': Path.home() / 'STOARI/video-personali-robert-higgsfield/21-revuelto-neve/export/21-revuelto-neve_reel_master.mp4',
    'villa': Path.home() / 'RDP-Editing-Studio-v2/projects/stoari/villa-dalla-pianta/out/villa_reel_v21.mp4',
}
# id, source, start, end (None = to the end), poster at, preview from
NEW = [
    ('la-frizione', 'frizione', 0.0, None, 73.8, 73.6),
    ('la-entrega', 'entrega', 0.0, 35.8, 9.0, 30.6),
    ('de-1948-a-hoy', 'costa', 0.0, None, 34.2, 32.6),
    ('marbella-reel', 'reel', 0.0, 41.0, 16.4, 15.6),
    # Added 10 Dec 2026: the Revuelto in the snow and the villa from the floor plan (reel v21), whole.
    ('revuelto-nieve', 'revuelto', 0.0, None, 11.5, 9.0),
    ('villa-desde-el-plano', 'villa', 0.0, None, 13.4, 12.4),
]
# Masters cut at 30 fps keep it: the snow drive at 24 fps drops frames. The rest are 24.
FPS = {'revuelto-nieve': 30}
# card n, slug, source, clip start, seconds, frame times a..d, still at (s into the clip),
# where the upright crop sits across the frame (0 = left edge, 1 = right edge)
CARDS = [
    # The slide on the gravel only (33.25–35.75 s); the car ends in the middle of the frame.
    ('07', 'costa', 'costa', 33.3, 2.3, (1.0, 9.0, 28.4, 40.4), 1.9, 0.5),
    # The cover coming off at the 1964 show (48.2–50.1 s), still on the uncovered car.
    ('08', 'frizione', 'frizione', 48.2, 1.9, (3.0, 6.0, 49.95, 74.3), 1.75, 0.5),
]


def run(args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def probe(path, entries):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', entries,
                        '-of', 'csv=p=0', str(path)], capture_output=True, text=True, check=True)
    return r.stdout


def size(path):
    w, h = (int(v) for v in re.findall(r'\d+', probe(path, 'stream=width,height'))[:2])
    return w, h


def duration(path):
    return float(probe(path, 'format=duration').strip().split('\n')[-1])


def webp(src, at, vf, out, q=84):
    still = out.with_suffix('.png')
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{at:.3f}', '-i', str(src), '-frames:v', '1', '-vf', vf, str(still)])
    run(['cwebp', '-quiet', '-q', str(q), str(still), '-o', str(out)])
    still.unlink()


def preview(src, at, upright, out):
    w, h = (540, 960) if upright else (960, 540)
    vf = f'fps=30,scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},format=yuv420p'
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{at:.3f}', '-t', '4', '-i', str(src), '-an', '-vf', vf,
         '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-movflags', '+faststart', str(out)])


def new_films():
    for fid, key, start, end, poster_at, preview_at in NEW:
        if ONLY and fid not in ONLY:
            continue
        src = SRC[key]
        w, h = size(src)
        upright = h > w
        end = end if end is not None else duration(src)
        length = end - start
        fade = f'fade=t=out:st={length - 0.5:.3f}:d=0.5' if end < duration(src) - 0.1 else 'null'
        scale = "scale=w=1080:h=-2" if upright else "scale=w=-2:h=1080"
        run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{start:.3f}', '-t', f'{length:.3f}', '-i', str(src),
             '-map', '0:v:0', '-map', '0:a:0',
             '-vf', f'fps={FPS.get(fid, 24)},{scale}:flags=lanczos,{fade},format=yuv420p',
             '-af', f'afade=t=out:st={length - 1.2:.3f}:d=1.2',
             '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', '21',
             '-maxrate', '8M', '-bufsize', '16M', '-c:a', 'aac', '-b:a', '160k',
             '-movflags', '+faststart', str(FILMS / f'{fid}.mp4')])
        pw, ph = (720, 1280) if upright else (1280, 720)
        webp(src, poster_at, f'scale={pw}:{ph}:force_original_aspect_ratio=increase:flags=lanczos,crop={pw}:{ph}', FILMS / f'{fid}.webp')
        preview(src, preview_at, upright, FILMS / f'{fid}-preview.mp4')
        out = FILMS / f'{fid}.mp4'
        print(f'{fid}: {duration(out):.1f} s, {out.stat().st_size / 1e6:.1f} MB, {size(out)}')


def cards():
    for n, slug, key, start, secs, frames, still, tall_x in CARDS:
        if ONLY and n not in ONLY:
            continue
        src = SRC[key]
        for shape, (w, h) in (('wide', (2160, 1440)), ('tall', (1200, 1500))):
            x = f'(iw-{w})*{tall_x}' if shape == 'tall' else '(iw-ow)/2'
            vf = f'scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h}:{x}:(ih-oh)/2'
            base = V2 / f'card-{n}-{shape}'
            run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{start:.3f}', '-t', f'{secs:.3f}', '-i', str(src), '-an',
                 '-vf', f'fps=24,{vf},format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20',
                 '-movflags', '+faststart', f'{base}.mp4'])
            webp(src, start + still, vf, Path(f'{base}.webp'))
        cover = 'scale=720:900:force_original_aspect_ratio=increase:flags=lanczos,crop=720:900'
        webp(src, start + still, cover, WORKS / f'{n}-{slug}.webp')
        for letter, at in zip('abcd', frames):
            webp(src, at, 'scale=900:1125:force_original_aspect_ratio=increase:flags=lanczos,crop=900:1125',
                 WORKS / f'{n}-{slug}-{letter}.webp')
        print(f'card {n}: {slug}')


# Frames for the pills in «What we film»: icon name, source (a master above or a film id), time.
WHAT = [
    ('house', 'villa-nora', 22.3), ('car', 'costa', 35.2), ('yacht', 'reel', 37.9), ('sofa', 'villa-hd', 19.5),
    ('drone', 'reel', 38.6), ('fpv', 'fpv-villa', 2.0), ('agent', 'villa-alfa-agent', 3.0), ('crane', 'project-3', 20.5),
    ('camera', 'villa-alfa-detail', 13.4), ('reel', 'cin-lento', 15.0),
]


def what():
    for icon, key, at in WHAT:
        src = SRC[key] if key in SRC else FILMS / f'{key}.mp4'
        webp(src, at, 'scale=480:254:force_original_aspect_ratio=increase:flags=lanczos,crop=480:254', V2 / f'what-{icon}.webp', q=80)
    print(f'what: {len(WHAT)} frames')


def gray(path, fps, start=None, secs=None, frames=None):
    args = ['ffmpeg', '-loglevel', 'error']
    if start is not None:
        args += ['-ss', f'{start:.3f}']
    if secs is not None:
        args += ['-t', f'{secs:.3f}']
    args += ['-i', str(path)]
    if frames:
        args += ['-frames:v', str(frames)]
    args += ['-vf', f'fps={fps},scale=64:64,format=gray', '-f', 'rawvideo', '-']
    raw = subprocess.run(args, capture_output=True, check=True, stdin=subprocess.DEVNULL).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 64 * 64).astype(np.float32)


def previews():
    """Find where each old preview starts in its full film, then cut it again."""
    done = {fid for fid, *_ in NEW}
    for old in sorted(FILMS.glob('*-preview.mp4')):
        fid = old.name[: -len('-preview.mp4')]
        if fid in done:
            continue
        film = FILMS / f'{fid}.mp4'
        if size(old)[0] >= 540 and min(size(old)) >= 540:
            print(f'{fid}: already sharp')
            continue
        target = gray(old, 30, frames=1)[0]
        coarse = gray(film, 4)
        at = float(np.argmin(((coarse - target) ** 2).mean(axis=1))) / 4
        lo = max(0.0, at - 0.5)
        fine = gray(film, 30, start=lo, secs=1.0)
        err = ((fine - target) ** 2).mean(axis=1)
        at = lo + float(np.argmin(err)) / 30
        at = min(at, max(0.0, duration(film) - 4.05))
        w, h = size(film)
        tmp = FILMS / f'.{fid}-preview.mp4'
        preview(film, at, h > w, tmp)
        tmp.replace(old)
        print(f'{fid}: preview from {at:.2f} s (match error {err.min():.0f}), {old.stat().st_size // 1024} KB')


if __name__ == '__main__':
    todo = [a for a in sys.argv[1:] if a in STEPS] or ['new', 'cards', 'previews']
    if 'new' in todo:
        new_films()
    if 'cards' in todo:
        cards()
    if 'previews' in todo:
        previews()
    if 'what' in todo:
        what()
