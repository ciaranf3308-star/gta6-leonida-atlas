#!/usr/bin/env python3
"""Append the wider-collectibles lane's 44 found + 18 not-found records
to hidden_files/other-collectibles-art/research.json.

Found records: taken from the manifest (imageUrl, title, note, source
page/site) with bytes/sha256 recomputed from the STAGED original (for
the two VicePulse items that is the .webp original, not the converted
.jpg in the manifest). Not-found records: found=false, null image
fields, note naming the sources checked for that row.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path("/home/hatch/workspace/gta6-leonida-atlas-wider-collectibles")
STAGED = ROOT / "hidden_files/other-collectibles-art/staged"
MANIFEST = ROOT / "scripts/other-collectibles-art-manifest.json"
RESEARCH = ROOT / "hidden_files/other-collectibles-art/research.json"
PINS = ROOT / "src/data/collectibles-fbrito-pins.generated.ts"

# itemId -> staged filename, parsed from the bundle script (the single
# source of truth for which staged file is the visually confirmed pick
# for each item). The bundle script's PICKS array holds
# [slug, stagedFile, itemId, title, sourceSite, sourcePage, imageUrl,
# how, note] tuples.
BUNDLE_SCRIPT = ROOT / "hidden_files/other-collectibles-art/tools/bundle-wider-collectibles.mjs"


def picks_from_bundle_script() -> dict[str, str]:
    text = BUNDLE_SCRIPT.read_text()
    out: dict[str, str] = {}
    for m in re.finditer(
        r"\[\s*'[^']+',\s*'([^']+)',\s*'(collectible:fbrito-[^']+)'",
        text,
    ):
        out[m.group(2)] = m.group(1)
    return out


PICKS = picks_from_bundle_script()

# itemId -> reason no usable published picture exists (checked 2026-12-01).
NOT_FOUND = {
    "collectible:fbrito-style-magazine-001": "VicePulse community screenshot (320x180) is a location thumbnail - the magazine is not discernible. No other published shot: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-style-magazine-002": "VicePulse community screenshot (320x180) is a location thumbnail - the magazine is not discernible. No other published shot: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-style-magazine-003": "VicePulse community screenshot (320x180) is a location thumbnail - the magazine is not discernible. No other published shot: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-style-magazine-004": "No VicePulse image published for this spot (404 on both URL patterns). No other published shot found: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-style-magazine-005": "No VicePulse image published for this spot (404 on both URL patterns). No other published shot found: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-style-magazine-006": "VicePulse image is a photograph of a TV screen, not a game shot of the magazine. No other published shot found: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-style-magazine-007": "No VicePulse image published for this spot (404 on both URL patterns). No other published shot found: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-036": "No VicePulse image published for this spot. Identified as Red Braided Cornrows via wikigtavi (#86: on top of the circular building, Waink-scannable) - map marker only, no photo. No other published shot found.",
    "collectible:fbrito-magazine-049": "No VicePulse image published for this spot. Identified as Sunset Blush via wikigtavi (#80: atop the bed, Waink-scannable) - map marker only, no photo. No other published shot found.",
    "collectible:fbrito-magazine-052": "No VicePulse image. VicePulse text: 'On the bed: read it to unlock a new beard style' - which beard style is unresolved (the only unplaced Jason beard style, Hipster Mustache, is listed at Tequesta, not Key Lento). No published photograph of the magazine itself found.",
    "collectible:fbrito-magazine-059": "No VicePulse image published for this spot. No published photograph of the magazine itself found: PowerPyx publishes no style-magazine guide; space4games (tables only) and GTABase (list only) have no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-060": "No VicePulse image published for this spot. No published photograph of the magazine itself found: PowerPyx publishes no style-magazine guide; space4games (tables only) and GTABase (list only) have no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-071": "No VicePulse image published for this spot. Identified as Diamond Adorned Pink Cat Eye by elimination (only Belville Lucia make-up style). No published photograph of the magazine itself found.",
    "collectible:fbrito-magazine-074": "No VicePulse image published for this spot. No published photograph of the magazine itself found: PowerPyx publishes no style-magazine guide; space4games (tables only) and GTABase (list only) have no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-080": "VicePulse community screenshot (320x180) is a location thumbnail - the magazine is not discernible. No other published shot: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-082": "VicePulse community screenshot (320x180) is a location thumbnail - the magazine is not discernible. No other published shot: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-085": "VicePulse community screenshot (320x180) is a location thumbnail - the magazine is not discernible. No other published shot: PowerPyx publishes no style-magazine guide; space4games and GTABase list the style with no photo; wikigtavi has the map marker only.",
    "collectible:fbrito-magazine-089": "No VicePulse image for this spot. The duplicate spot's image (magazine-091, same shopping centre) shows a person by a fence with no magazine visible. No other published shot found.",
}


def sha256_of(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def pin_titles() -> dict[str, str]:
    """fbrito pin id (without the collectible: prefix) -> title."""
    text = PINS.read_text()
    out: dict[str, str] = {}
    # Pins are JSON objects: "id": "collectible:fbrito-magazine-035",
    # "title": "Orca: A Whole Different Animal", ...
    for m in re.finditer(r'"id":\s*"collectible:fbrito-([^"]+)",\s*"title":\s*"((?:[^"\\]|\\.)*)"', text):
        out[m.group(1)] = m.group(2)
    return out


def main() -> int:
    manifest = json.loads(MANIFEST.read_text())
    research = json.loads(RESEARCH.read_text())
    existing = {r["itemId"] for r in research["items"]}
    assert len(research["items"]) == 17, len(research["items"])
    by_id = {r["itemId"]: r for r in manifest["resolved"]}

    # --- 44 found records -------------------------------------------
    assert set(PICKS) == set(by_id) - existing, (
        "pick/manifest mismatch: ",
        sorted(set(PICKS) ^ (set(by_id) - existing))[:10],
    )
    for item_id, staged_name in PICKS.items():
        staged = STAGED / staged_name
        assert staged.exists(), f"missing staged file {staged}"
        rec = by_id[item_id]
        research["items"].append({
            "bytes": staged.stat().st_size,
            "found": True,
            "imageUrl": rec["imageUrl"],
            "itemId": item_id,
            "kind": "magazine",
            "localFile": f"hidden_files/other-collectibles-art/staged/{staged_name}",
            "note": rec["note"],
            "sha256": sha256_of(staged),
            "sourcePage": rec["sourcePage"],
            "sourceSite": rec["sourceSite"],
            "title": rec["title"],
        })

    # --- 18 not-found records ---------------------------------------
    titles = pin_titles()
    for item_id, note in NOT_FOUND.items():
        short = item_id.removeprefix("collectible:fbrito-")
        assert short in titles, f"no pin title for {item_id}"
        research["items"].append({
            "bytes": None,
            "found": False,
            "imageUrl": None,
            "itemId": item_id,
            "kind": "magazine",
            "localFile": None,
            "note": note,
            "sha256": None,
            "sourcePage": None,
            "sourceSite": None,
            "title": titles[short],
        })

    assert len(research["items"]) == 79, len(research["items"])
    found = sum(1 for r in research["items"] if r["found"])
    assert found == 61, found
    RESEARCH.write_text(json.dumps(research, indent=2, ensure_ascii=False) + "\n")
    print(f"research.json now has {len(research['items'])} items, {found} found, "
          f"{len(research['items']) - found} not found")
    return 0


if __name__ == "__main__":
    sys.exit(main())
