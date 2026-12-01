#!/usr/bin/env python3
"""Build labelled contact sheets from staged candidate images.

Usage: python3 tools/contact-sheets.py <outdir>
Reads a fixed section map (defined below) and writes one sheet per
1-2 sections: each cell labelled with the source filename so the
held-up / scan / book shot can be picked by file, never by number
alone. Sheets are 2 columns; each cell 960x540 + 28px label strip.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
STAGED = ROOT / "staged"
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "sheets"
OUT.mkdir(parents=True, exist_ok=True)

CELL_W, CELL_H, LABEL_H = 960, 540, 30
try:
    FONT = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
except Exception:
    FONT = ImageFont.load_default()


def sheet(sections, name):
    """sections: list of (title, [filenames]). One sheet, 2 cols."""
    rows = []
    for title, files in sections:
        rows.append(("title", title))
        for i in range(0, len(files), 2):
            rows.append(("pair", files[i:i + 2]))
    height = sum(LABEL_H + 8 if r[0] == "title" else CELL_H + LABEL_H + 8 for r in rows)
    img = Image.new("RGB", (CELL_W * 2 + 24, height), "white")
    d = ImageDraw.Draw(img)
    y = 0
    for kind, payload in rows:
        if kind == "title":
            d.rectangle([0, y, img.width, y + LABEL_H + 8], fill=(30, 30, 30))
            d.text((12, y + 6), payload, fill="white", font=FONT)
            y += LABEL_H + 8
        else:
            for j, fn in enumerate(payload):
                x = 12 + j * (CELL_W + 0)
                path = STAGED / fn
                try:
                    im = Image.open(path).convert("RGB")
                    im.thumbnail((CELL_W, CELL_H))
                    img.paste(im, (x + (CELL_W - im.width) // 2, y))
                except Exception as e:
                    d.text((x + 10, y + 200), f"UNREADABLE {fn}: {e}", fill="red", font=FONT)
                d.rectangle([x, y + CELL_H, x + CELL_W, y + CELL_H + LABEL_H], fill=(230, 230, 230))
                d.text((x + 8, y + CELL_H + 5), fn, fill="black", font=FONT)
            y += CELL_H + LABEL_H + 8
    out = OUT / f"{name}.jpg"
    img.save(out, quality=88)
    print(f"wrote {out} ({img.width}x{img.height})")


# --- Section map: (sheet name, [(title, [staged filenames])]) ---
MAG = "pp-mag-location-{}.jpg"
TAT = "pp-tat-{}.jpg"
SWAP = "pp-swap-guide-{}-{}.jpg"
MAG_SECTIONS = [
    ("Orca (035) 71-74", [MAG.format(n) for n in (71, 72, 73, 74)]),
    ("Dicked Down in Deep Space (039) 79-82", [MAG.format(n) for n in (79, 80, 81, 82)]),
    ("BOMBAZO! (011) 94-97", [MAG.format(n) for n in (94, 95, 96, 97)]),
    ("Body Copy (010) 100-101", [MAG.format(n) for n in (100, 101)]),
    ("Law & Litigation (065) 102-106", [MAG.format(n) for n in (102, 103, 104, 105, 106)]),
    ("Two Pricks in the Bush (057) 145-149", [MAG.format(n) for n in (145, 146, 147, 148, 149)]),
    ("Driveshaft (004) 107-110", [MAG.format(n) for n in (107, 108, 109, 110)]),
    ("PECHE (016) 111-112", [MAG.format(n) for n in (111, 112)]),
    ("Passion B.C. (056) 117-121", [MAG.format(n) for n in (117, 118, 119, 120, 121)]),
    ("Ratface (105) 122-125", [MAG.format(n) for n in (122, 123, 124, 125)]),
    ("Ashes of Glory (040) 126-130", [MAG.format(n) for n in (126, 127, 128, 129, 130)]),
    ("Lights Camera Affirmative Action (061) 131-135", [MAG.format(n) for n in (131, 132, 133, 134, 135)]),
    ("Children of Wizard Wang (book-swap-009) 173-177", [MAG.format(n) for n in (173, 174, 175, 176, 177)]),
    ("Lethal By Design (041) 178-182", [MAG.format(n) for n in (178, 179, 180, 181, 182)]),
    ("Endowed (007) 136-139", [MAG.format(n) for n in (136, 137, 138, 139)]),
    ("11:59 (002) 150-153", [MAG.format(n) for n in (150, 151, 152, 153)]),
    ("Foiled (008) 154-155", [MAG.format(n) for n in (154, 155)]),
    ("Manly Gaze (003) 156-160", [MAG.format(n) for n in (156, 157, 158, 159, 160)]),
    ("Cowboy's Prayer (030) 165-168", [MAG.format(n) for n in (165, 166, 167, 168)]),
    ("Trigger Happy (001) 169-172", [MAG.format(n) for n in (169, 170, 171, 172)]),
]
SWAP_SECTIONS = [
    ("Swap #1 Wizard's Ruin (book-swap-006)", [SWAP.format(1, i) for i in (1, 2, 3, 4)]),
    ("Swap #2 Killer Prom (book-swap-010)", [SWAP.format(2, i) for i in (1, 2, 3, 4)]),
    ("Swap #3 Thighlander (book-swap-005)", [SWAP.format(3, i) for i in (1, 2, 3, 4)]),
    ("Swap #4 Goodnight Dollface (book-swap-003)", [SWAP.format(4, i) for i in (1, 2, 3, 4)]),
    ("Swap #5 Outback Gas Junkie (book-swap-002)", ["pp-swap-location-{}.jpg".format(i) for i in (1, 2, 3, 4)]),
    ("Swap #6 Humanity vs Space (book-swap-001)", [SWAP.format(6, i) for i in (1, 2, 3, 4)]),
    ("Swap #7 Badlands Revenge (book-swap-004)", [SWAP.format(7, i) for i in (1, 2, 3, 4)]),
]
TAT_SECTIONS = [
    ("Tat #1 Freedom Raft (050) 01,02,03,81,65", [TAT.format(n) for n in ("01", "02", "03", "81", "65")]),
    ("Tat #2 Backyard Wrestler (051) 5,6,4,59,77", [TAT.format(n) for n in ("5", "6", "4", "59", "77")]),
    ("Tat #3 Mermaid (064) 10,9,8,7,87,68", [TAT.format(n) for n in ("10", "9", "8", "7", "87", "68")]),
    ("Tat #4 Monster Sculpture (111) 13,12,11,79,62", [TAT.format(n) for n in ("13", "12", "11", "79", "62")]),
    ("Tat #5 Tower Tarot (086) 17,16,15,14,69,85", [TAT.format(n) for n in ("17", "16", "15", "14", "69", "85")]),
    ("Tat #7 Tee'd Off Dino (047) 24,23,22,21,57,74", [TAT.format(n) for n in ("24", "23", "22", "21", "57", "74")]),
    ("Tat #8 Bridge to Enlightenment (062) 27,26,25,76,61", [TAT.format(n) for n in ("27", "26", "25", "76", "61")]),
    ("Tat #9 Circle of Hell (042) 30,29,28,60,72", [TAT.format(n) for n in ("30", "29", "28", "60", "72")]),
    ("Tat #10 Home Sweet Home (031) 33,32,31,80,64", [TAT.format(n) for n in ("33", "32", "31", "80", "64")]),
    ("Tat #11 Hovercraft (044) 36,35,34,58,75", [TAT.format(n) for n in ("36", "35", "34", "58", "75")]),
    ("Tat #12 Beached Cargo (073) 38,37,36-1,83,67", [TAT.format(n) for n in ("38", "37", "36-1", "83", "67")]),
    ("Tat #13 Wandering Cowboy (096) 41,40,39,89,88", [TAT.format(n) for n in ("41", "40", "39", "89", "88")]),
    ("Tat #16 Graffiti Point (055) 52,51,50,49,63,82", [TAT.format(n) for n in ("52", "51", "50", "49", "63", "82")]),
    ("Tat #17 Even Death (066) 55,54,53,86,71", [TAT.format(n) for n in ("55", "54", "53", "86", "71")]),
]
VP_SECTIONS = [
    ("VicePulse styles (320x180 thumbs - check what each shows)",
     ["vp-style-magazine-001.webp", "vp-style-magazine-002.webp", "vp-style-magazine-003.webp",
      "vp-style-magazine-006.webp", "vp-magazine-034.webp", "vp-magazine-080.webp",
      "vp-magazine-082.webp", "vp-magazine-085.webp", "vp-magazine-091.webp",
      "vp-magazine-053.webp", "vp-magazine-083.webp"]),
    ("VicePulse tattoos + scrapbook + alien (check what each shows)",
     ["vp-magazine-031.webp", "vp-magazine-042.webp", "vp-magazine-044.webp",
      "vp-magazine-047.webp", "vp-magazine-051.webp", "vp-magazine-062.webp",
      "vp-magazine-110.webp", "vp-magazine-111.webp", "vp-comics-002.webp"]),
]


def main():
    for i in range(0, len(MAG_SECTIONS), 2):
        sheet(MAG_SECTIONS[i:i + 2], f"mag-{i // 2 + 1:02d}")
    for i in range(0, len(SWAP_SECTIONS), 2):
        sheet(SWAP_SECTIONS[i:i + 2], f"swap-{i // 2 + 1:02d}")
    for i in range(0, len(TAT_SECTIONS), 2):
        sheet(TAT_SECTIONS[i:i + 2], f"tat-{i // 2 + 1:02d}")
    for i in range(0, len(VP_SECTIONS), 1):
        sheet(VP_SECTIONS[i:i + 1], f"vp-{i + 1:02d}")
    sheet([("space4games style hero", ["s4g-hero.jpg"])], "s4g-01")


if __name__ == "__main__":
    main()
