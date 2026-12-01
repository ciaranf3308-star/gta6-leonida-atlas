#!/usr/bin/env python3
"""Build labelled contact sheets of the staged Standout pictures for
the eyeball pass (same standard as the base lane's 14 sheets).

Usage:
    python3 tools/contact-sheets.py

Reads hidden_files/vehicle-art-standouts/research.json (group order)
and staged/<slug>.webp, writes sheets/standouts-<nn>.png — 20 tiles
per sheet (5 cols x 4 rows), each tile the 512x256 picture scaled to
256x128 with its slug + group printed underneath. A tile whose
picture is missing, blank, or the wrong kind is visible at a glance.
"""
import json
import os

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

TILE_W, TILE_H = 256, 128
LABEL_H = 26
COLS, ROWS = 5, 4
PER_SHEET = COLS * ROWS


def main():
    research = json.load(open(os.path.join(ROOT, 'research.json')))
    sheets_dir = os.path.join(ROOT, 'sheets')
    os.makedirs(sheets_dir, exist_ok=True)
    try:
        from PIL import ImageFont
        font = ImageFont.load_default()
    except Exception:  # noqa: BLE001
        font = None
    for start in range(0, len(research), PER_SHEET):
        batch = research[start:start + PER_SHEET]
        sheet = Image.new(
            'RGB',
            (COLS * TILE_W, ROWS * (TILE_H + LABEL_H)),
            (245, 245, 245),
        )
        draw = ImageDraw.Draw(sheet)
        for i, rec in enumerate(batch):
            col, row = i % COLS, i // COLS
            x, y = col * TILE_W, row * (TILE_H + LABEL_H)
            path = os.path.join(ROOT, 'staged', f"{rec['slug']}.webp")
            try:
                with Image.open(path) as im:
                    im = im.convert('RGB').resize((TILE_W, TILE_H))
                    sheet.paste(im, (x, y))
            except Exception as exc:  # noqa: BLE001
                draw.rectangle([x, y, x + TILE_W, y + TILE_H], fill=(200, 40, 40))
                draw.text((x + 4, y + 4), f'ERROR: {exc}', fill=(255, 255, 255), font=font)
            draw.text(
                (x + 4, y + TILE_H + 4),
                f"{rec['slug']} [{rec['group']}]",
                fill=(20, 20, 20),
                font=font,
            )
        out = os.path.join(sheets_dir, f'standouts-{start // PER_SHEET + 1:02d}.png')
        sheet.save(out)
        print(f'wrote {out} ({len(batch)} tiles)')
    print(f'{len(research)} tiles on {(len(research) + PER_SHEET - 1) // PER_SHEET} sheets')


if __name__ == '__main__':
    main()
