#!/usr/bin/env python3
"""Shrink images for the web: resize to a maximum width and save as WebP.

Usage:
  python3 scripts/optimize_images.py PATH [PATH ...] [--max-width 1600] [--quality 80] [--replace]

PATH is an image or a folder (searched recursively for png, jpg, jpeg).
Without --replace the originals are kept and a .webp is written next to each.
With --replace the original is deleted once the .webp is written.
Needs Pillow:  pip install pillow
"""
import argparse
import os
import sys
from pathlib import Path

from PIL import Image

EXTS = {'.png', '.jpg', '.jpeg'}


def collect(paths):
    for p in map(Path, paths):
        if p.is_dir():
            yield from (f for f in sorted(p.rglob('*')) if f.suffix.lower() in EXTS)
        elif p.suffix.lower() in EXTS:
            yield p


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('paths', nargs='+')
    ap.add_argument('--max-width', type=int, default=1600)
    ap.add_argument('--quality', type=int, default=80)
    ap.add_argument('--replace', action='store_true')
    a = ap.parse_args()

    before = after = 0
    for f in collect(a.paths):
        im = Image.open(f)
        has_alpha = im.mode in ('RGBA', 'LA') or 'transparency' in im.info
        im = im.convert('RGBA' if has_alpha else 'RGB')
        if im.width > a.max_width:
            im = im.resize((a.max_width, round(im.height * a.max_width / im.width)), Image.LANCZOS)
        out = f.with_suffix('.webp')
        im.save(out, 'WEBP', quality=a.quality, method=6)
        b, n = os.path.getsize(f), os.path.getsize(out)
        before += b
        after += n
        print(f'{f}: {b // 1024} KB -> {n // 1024} KB ({im.width}x{im.height})')
        if a.replace:
            f.unlink()
    print(f'Total: {before // 1024} KB -> {after // 1024} KB')


if __name__ == '__main__':
    sys.exit(main())
