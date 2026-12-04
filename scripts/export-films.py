#!/usr/bin/env python3
"""Web exports of the catalogue films from the originals.

    python3 scripts/export-films.py "<folder 'STOARI — лучшие видео'>" [public/films] [id ...]

Writes <id>.mp4 (full film, H.264 + AAC, fast start), <id>.webp (poster) and
<id>-preview.mp4 (4 s, silent) — the same three files every catalogue entry
has. Title and end cards carrying another company's logo are trimmed off,
the same rule as everywhere else on the site. Entries with no poster time
export the full film only and keep the poster and preview already there:
those are the older films whose copies on the Mac were 15 s excerpts
(Hostinger needs the full ones, scripts/check-film-durations.mjs checks).

The car film is published as "Roadster": its file is named after the car's
make and the dealer on the number plate, and neither goes on the site. Its
poster and preview are taken from shots with no badge in frame.
"""
import re
import subprocess
import sys
from pathlib import Path

SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / 'Desktop' / 'STOARI — лучшие видео'
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parent.parent / 'public' / 'films'
ONLY = set(sys.argv[3:])

FILMS = [
    # id, source, start, end (None = to the end), fps, poster at, preview from
    ('villa-nora', '1 Виллы/Villa Nora.mp4', 0.0, None, 30, 22.3, 21.7),
    # Starts after the agency's logo title (0–3 s).
    ('puente-romano', '1 Виллы/Webster — Puente Romano.mp4', 3.0, None, 25, 15.6, 15.0),
    # Ends before the brand end card (40.6 s on). Poster: the flank under the
    # cypresses; preview: the palm road, the dancer, the driver's eyes.
    ('roadster', '4 Машины/Mercedes SL — Ryan Mille.mp4', 0.0, 40.55, 24, 11.0, 4.9),
    # Full length, poster and preview kept (see above). Upright films stay upright.
    ('villa-alfa-tour', '1 Виллы/Villa Alfa — полный тур (3 мин).mp4', 0.0, None, 25, None, None),
    ('cin-lento', '1 Виллы/Cin Lento — классическая вилла (вертикальное).mov', 0.0, None, '30000/1001', None, None),
    ('villa-alfa-agent', '1 Виллы/Villa Alfa — агент (вертикальное).mp4', 0.0, None, '30000/1001', None, None),
    ('villa-hd', '1 Виллы/Villa — день и ночь.mov', 0.0, None, '30000/1001', None, None),
    ('villa-alfa-detail', '1 Виллы/Villa Alfa — детали (вертикальное).mp4', 0.0, None, '30000/1001', None, None),
    ('villa-alfa-short', '1 Виллы/Villa Alfa — короткий (вертикальное).mp4', 0.0, None, '30000/1001', None, None),
    ('fpv-villa', '2 FPV и дрон/FPV Villa — пролёт дроном.mov', 0.0, None, 25, None, None),
    ('ultimo-llamada', '2 FPV и дрон/Última llamada — FPV (вертикальное).mp4', 0.0, None, 30, None, None),
    ('madronal', '3 Стройка/El Madroñal — от участка до виллы (вертикальное).mp4', 0.0, None, 30, None, None),
]


def run(args):
    subprocess.run(args, check=True)


def upright(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
                        '-of', 'csv=p=0', str(path)], capture_output=True, text=True, check=True)
    # Some .mov files list the stream twice; take the first width and height.
    w, h = (int(v) for v in re.findall(r'\d+', r.stdout)[:2])
    return h > w


def duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of',
                        'default=nw=1:nk=1', str(path)], capture_output=True, text=True, check=True)
    return float(r.stdout)


for fid, rel, start, end, fps, poster_at, preview_at in FILMS:
    if ONLY and fid not in ONLY:
        continue
    src = SRC / rel
    end = end if end is not None else duration(src)
    length = end - start
    fade = f'fade=t=out:st={length - 0.5:.3f}:d=0.5' if end < duration(src) - 0.1 else 'null'
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{start:.3f}', '-t', f'{length:.3f}', '-i', str(src),
         '-vf', f"fps={fps},scale=w='min(iw,{1080 if upright(src) else 1920})':h=-2:flags=lanczos,{fade},format=yuv420p",
         '-af', f'afade=t=in:st=0:d={0.4 if start > 0 else 0.01},afade=t=out:st={length - 1.2:.3f}:d=1.2',
         '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', '23',
         '-maxrate', '6M', '-bufsize', '12M', '-c:a', 'aac', '-b:a', '128k',
         '-movflags', '+faststart', str(OUT / f'{fid}.mp4')])
    out = OUT / f'{fid}.mp4'
    if poster_at is None:
        print(f'{fid}: {duration(out):.1f} s, {out.stat().st_size / 1e6:.1f} MB (poster and preview kept)')
        continue
    # This ffmpeg has no WebP encoder: grab a PNG frame, then cwebp (Homebrew `webp`).
    still = OUT / f'.{fid}-poster.png'
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{poster_at:.3f}', '-i', str(src), '-frames:v', '1',
         '-vf', 'scale=1280:720:flags=lanczos', str(still)])
    run(['cwebp', '-quiet', '-q', '82', str(still), '-o', str(OUT / f'{fid}.webp')])
    still.unlink()
    run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{preview_at:.3f}', '-t', '4', '-i', str(src), '-an',
         '-vf', 'fps=30,scale=640:360:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow',
         '-crf', '28', '-movflags', '+faststart', str(OUT / f'{fid}-preview.mp4')])
    print(f'{fid}: {duration(out):.1f} s, {out.stat().st_size / 1e6:.1f} MB')
