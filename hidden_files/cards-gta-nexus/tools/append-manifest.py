#!/usr/bin/env python3
"""Append the 27 gta-nexus records to scripts/card-art-manifest.json and
write the lane MANIFEST.json. Person/variant/setId come from the checklist
(src/data/card-checklist.generated.ts) — the authoritative spellings.
Bytes + sha256 are OF THE BUNDLED FILE (bundle-results.json, post-crop).
Dedup by slotId|view; the tip manifest has 270 resolved, new total 297.
"""
import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
LANE = REPO / "hidden_files" / "cards-gta-nexus"
CROP_NOTE = ("Cropped to the card bounds for the album face (presentation crop "
             "of the gameplay photo; the card art itself is untouched — no "
             "stretch, recolour or clean-up).")
BAND_NOTE = ("Photo is a close-up of the card's centre band — the card's "
             "top/bottom are cut by the photo frame itself; the crop is the "
             "visible card bounds. ")
CENTER_BAND = {7, 22, 28, 51, 53}

retrieved = json.loads((LANE / "retrieved.json").read_text())
results = {r["n"]: r for r in json.loads((LANE / "bundle-results.json").read_text())}
checklist = (REPO / "src" / "data" / "card-checklist.generated.ts").read_text()

def checklist_fields(slot_id):
    i = checklist.find(f'"{slot_id}"')
    assert i >= 0, slot_id
    seg = checklist[i:i + 600]
    person = re.search(r'"person": "([^"]+)"', seg).group(1)
    variant = re.search(r'"variant": "([^"]+)"', seg).group(1)
    set_id = re.search(r'"setId": "([^"]+)"', seg).group(1)
    return person, variant, set_id

manifest_path = REPO / "scripts" / "card-art-manifest.json"
manifest = json.loads(manifest_path.read_text())
resolved = manifest["resolved"]
assert len(resolved) == 270, len(resolved)
seen = {f"{r['slotId']}|{r['view']}" for r in resolved}

records = []
for e in retrieved["entries"]:
    if e["verdict"] != "bundle":
        continue
    r = results[e["n"]]
    person, variant, set_id = checklist_fields(e["slotId"])
    assert set_id == e["setSlug"], (set_id, e["setSlug"])
    key = f"{e['slotId']}|front"
    assert key not in seen, f"duplicate {key}"
    seen.add(key)
    how = f"gta-nexus pin {e['pinId']} ({e['pinName']}): {e['variantEvidence']}"
    note_parts = []
    if e.get("notes"):
        note_parts.append(e["notes"])
    if r["cropped"]:
        if e["n"] in CENTER_BAND:
            note_parts.append(BAND_NOTE + CROP_NOTE)
        else:
            note_parts.append(CROP_NOTE)
    else:
        note_parts.append(f"Full-frame card face ({r['before']}), no crop.")
    records.append({
        "slotId": e["slotId"],
        "setId": set_id,
        "person": person,
        "variant": variant,
        "view": "front",
        "source": "gta-nexus",
        "sourceSite": "gta-nexus",
        "sourcePage": e["sourcePage"],
        "imageUrl": e["imageUrl"],
        "localFile": e["localFile"],
        "how": how,
        "note": " ".join(note_parts),
        "bytes": r["bundledBytes"],
        "sha256": r["bundledSha256"],
        "format": "webp",
    })

assert len(records) == 27
# staged-original hashes must be untouched by the bundle step
for e in retrieved["entries"]:
    if e["verdict"] != "bundle":
        continue
    import hashlib
    p = REPO / e["stagedFile"]
    assert hashlib.sha256(p.read_bytes()).hexdigest() == e["sha256"], e["n"]

manifest["resolved"] = resolved + records
assert len(manifest["resolved"]) == 297
manifest_path.write_text(json.dumps(manifest, indent=2) + "\n")
print(f"manifest resolved: 270 -> {len(manifest['resolved'])}")

lane_manifest = {
    "lane": "cards-gta-nexus",
    "generated": "2026-12-01",
    "source": "hidden_files/cards-gta-nexus/retrieved.json (27 verdict 'bundle')",
    "manifest": records,
}
(LANE / "MANIFEST.json").write_text(json.dumps(lane_manifest, indent=2) + "\n")
print(f"wrote {LANE / 'MANIFEST.json'} ({len(records)} records)")
for rec in records:
    print(f"  {rec['slotId']}  {rec['bytes']}B {rec['sha256'][:12]}...")
