#!/usr/bin/env python3
"""Bundle the 27 verified gta-nexus card faces (worker 3).

Method (v0.33.7 measured-crop, as the cards-17 lane did): each crop box was
measured from the actual staged image — brightness-step profiles (column/row
mean gradients) plus a direct visual read of every file with the measured box
drawn on it in red (hidden_files/cards-gta-nexus box sheets; /tmp/nexus-sheets).
A 3% margin is added on every side so an estimation error cannot clip the
card. Crops are applied to the bundled copies under public/assets/cards/
only — the staged originals are never touched, so a bad crop can be re-cut.

Aspect guard: the cards-17 tool refused crops outside 0.4-0.95. Five of these
shots are close-ups where the PHOTO ITSELF cuts the card top/bottom (the card
overfills the frame vertically), so the visible card band is legitimately
wider than 0.95 (n07, n22, n28, n51, n53); n31 is a tilted small card at
0.97. Those are logged as exceptions and verified by the red-box read-back,
not refused — refusing would leave background bars around a card that
already fills the frame. If the card already fills the frame (n08, n35,
n94), the staged file is copied verbatim, no crop.

Re-runnable: always re-copies from the staged originals and re-crops.
"""
import hashlib
import json
import shutil
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parents[3]
LANE = REPO / "hidden_files" / "cards-gta-nexus"
RETRIEVED = json.loads((LANE / "retrieved.json").read_text())

# n -> (x0, y0, x1, y1) fractions of the frame, measured card bounds.
CROPS = {
    2: (0.35, 0.10, 0.67, 0.92), 3: (0.30, 0.05, 0.62, 0.90),
    7: (0.13, 0.00, 0.67, 1.00), 11: (0.14, 0.14, 0.83, 0.88),
    21: (0.10, 0.05, 0.91, 0.96), 22: (0.13, 0.00, 0.85, 1.00),
    25: (0.08, 0.03, 0.88, 0.97), 28: (0.05, 0.00, 0.92, 1.00),
    29: (0.15, 0.22, 0.72, 0.78), 31: (0.30, 0.22, 0.63, 0.88),
    32: (0.38, 0.45, 0.63, 0.76), 37: (0.25, 0.18, 0.76, 0.90),
    41: (0.16, 0.20, 0.70, 0.88), 42: (0.42, 0.14, 0.74, 0.98),
    44: (0.44, 0.18, 0.76, 0.84), 51: (0.13, 0.00, 1.00, 1.00),
    53: (0.17, 0.00, 0.91, 1.00), 59: (0.36, 0.14, 0.69, 0.88),
    61: (0.28, 0.24, 0.52, 0.88), 64: (0.35, 0.28, 0.60, 0.58),
    68: (0.38, 0.12, 0.70, 0.97), 84: (0.12, 0.17, 0.79, 0.98),
    85: (0.12, 0.10, 0.75, 0.97), 87: (0.38, 0.12, 0.62, 0.80),
}
WHOLE = {8, 35, 94}  # card already fills the frame
# Close-up centre-band shots: the photo itself cuts the card top/bottom, so
# the visible card band is wider than the 0.4-0.95 portrait guard.
CENTER_BAND = {7, 22, 28, 51, 53}
MARGIN = 0.03
CROP_NOTE = ("Cropped to the card bounds for the album face (presentation crop "
             "of the gameplay photo; the card art itself is untouched — no "
             "stretch, recolour or clean-up).")
BAND_NOTE = ("Photo is a close-up of the card's centre band — the card's "
             "top/bottom are cut by the photo frame itself; the crop is the "
             "visible card bounds. ")

def sha256(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()

def main():
    entries = [e for e in RETRIEVED["entries"] if e["verdict"] == "bundle"]
    assert len(entries) == 27, len(entries)
    assert set(CROPS) | WHOLE == {e["n"] for e in entries}
    results = []
    for e in entries:
        staged = REPO / e["stagedFile"]
        assert staged.exists(), staged
        assert sha256(staged) == e["sha256"], f"staged hash mismatch n{e['n']}"
        assert staged.stat().st_size == e["bytes"], f"staged size mismatch n{e['n']}"
        dest = REPO / e["localFile"]
        dest.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(staged)
        W, H = im.size
        if e["n"] in WHOLE:
            shutil.copyfile(staged, dest)
            results.append({**e, "cropped": False, "crop": None,
                            "before": f"{W}x{H}", "after": f"{W}x{H}"})
            print(f"n{e['n']:>2} whole  {W}x{H} (verbatim copy)")
            continue
        fx0, fy0, fx1, fy1 = CROPS[e["n"]]
        x0 = max(0, int((fx0 - MARGIN) * W))
        y0 = max(0, int((fy0 - MARGIN) * H))
        x1 = min(W, int((fx1 + MARGIN) * W) + 1)
        y1 = min(H, int((fy1 + MARGIN) * H) + 1)
        w, h = x1 - x0, y1 - y0
        aspect = w / h
        flag = ""
        if not (0.4 <= aspect <= 0.95):
            flag = "  <-- ASPECT EXCEPTION (centre-band/tilt, verified by red-box read)"
            assert e["n"] in CENTER_BAND or e["n"] == 31, e["n"]
        im.convert("RGB").crop((x0, y0, x1, y1)).save(dest, "WEBP", quality=92)
        results.append({**e, "cropped": True,
                        "crop": [x0, y0, x1, y1],
                        "cropFrac": [fx0, fy0, fx1, fy1],
                        "before": f"{W}x{H}", "after": f"{w}x{h}",
                        "aspect": round(aspect, 2)})
        print(f"n{e['n']:>2} crop   {W}x{H} -> {w}x{h} aspect {aspect:.2f}{flag}")
    # bundled bytes + sha256
    for r in results:
        p = REPO / r["localFile"]
        r["bundledBytes"] = p.stat().st_size
        r["bundledSha256"] = sha256(p)
        r["bundledDims"] = f"{Image.open(p).size[0]}x{Image.open(p).size[1]}"
    (LANE / "bundle-results.json").write_text(json.dumps(results, indent=1))
    print(f"\nwrote {LANE / 'bundle-results.json'}")
    print("cropped:", sum(1 for r in results if r["cropped"]),
          "whole:", sum(1 for r in results if not r["cropped"]))

if __name__ == "__main__":
    main()
