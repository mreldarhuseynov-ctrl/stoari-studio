#!/usr/bin/env python3
"""Fold the built script, stylesheet and fonts into index.html, for a preview copy of the site.

    npx vite build --base=./ --outDir <dir> --emptyOutDir
    python3 -I scripts/inline-page.py <dir>

The team preview is a page on claude.ai (an artifact). It runs in a
sandboxed frame with no origin of its own, so script and font requests that
need CORS can fail there. This puts the JavaScript, the CSS and every font
inside index.html (fonts as data: URIs). Videos and pictures stay as files
next to it and load by relative path, which is why the build uses --base=./.

The preview needs index.html plus the v2, team, works, services and films
folders (films without _meta.json) and logo/word-280.png (the header and
footer wordmark). It does not need api, hero, assets or the legal pages. The
contact form cannot send from the preview.
"""
import base64
import re
import sys
from pathlib import Path

MIME = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.png': 'image/png',
        '.webp': 'image/webp', '.jpg': 'image/jpeg'}


def main(root: Path) -> None:
    page = root / 'index.html'
    html = page.read_text()
    js_tag = re.search(r'<script type="module" crossorigin src="\./assets/(index-[^"]+\.js)"></script>', html)
    css_tag = re.search(r'<link rel="stylesheet" crossorigin href="\./assets/(index-[^"]+\.css)">', html)
    if not js_tag or not css_tag:
        sys.exit('index.html has no ./assets script or stylesheet: build with --base=./ first')

    # A literal "</script" inside the code would end the inline script early.
    js = re.sub(r'</(script)', r'<\\/\1', (root / 'assets' / js_tag.group(1)).read_text(), flags=re.I)

    def data_uri(m: re.Match) -> str:
        f = root / 'assets' / m.group(1)
        return f'url(data:{MIME[f.suffix]};base64,{base64.b64encode(f.read_bytes()).decode()})'

    css = re.sub(r'url\(\./([^)]+)\)', data_uri, (root / 'assets' / css_tag.group(1)).read_text())

    html = html.replace(css_tag.group(0), f'<style>{css}</style>')
    # The module script ran deferred; at the end of the body it still runs after parsing.
    html = html.replace(js_tag.group(0), '').replace('</body>', f'<script type="module">{js}</script>\n</body>')
    page.write_text(html)
    print(f'{page}: {len(html.encode()) / 1e6:.2f} MB')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]))
