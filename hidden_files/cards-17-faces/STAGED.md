# CARDS-17 faces — staging notes (Worker A: download + verify)

**Date:** 2026-12-01 · **Branch:** `cards-17-faces` @ `519cf64fa` · **Worktree:** `~/workspace/.tmp-cards-17-faces`
**Audit:** `hidden_files/images-audit/cards-audit.md` (copied in from the main tree; nothing else touched there)
**Result: 16 of 17 staged and visually verified. The lane bundles 16, not 17.**

## Staged (16) — all PASS visual verification

All 16 downloaded HTTP 200 with image content-types, saved ORIGINAL (no crop/recolour/resize)
into `hidden_files/cards-17-faces/staged/` under the v0.33.7 naming pattern
`<set-slug>--<card-slug>--<variant>-front.<original-ext>`. Every file was read and
visually confirmed to show the card's face/artwork (in-game inspection capture, held-up
card, name + variant toast matching the slot). Full per-file bytes/sha256/dimensions/
verdicts live in `STAGED.json`. 15 are Push Square 900×506 JPEGs; Charlie Spears is a
1248×1856 WebP full-frame face from thedailycheckpoint.

| # | Slot | Source |
|---|------|--------|
| 1 | Angel Cienfuegos (pink), Flamingos | Push Square §8 |
| 2 | Charlie Spears (standard), Flamingos | thedailycheckpoint Vol. 1 |
| 3 | Jude Flores (standard), Flamingos | Push Square §2 |
| 4 | Julian Cruz (bronze), Flamingos | Push Square §16 |
| 5 | Sammy Woodsworth (standard), Flamingos | Push Square §1 |
| 6 | Drake (silver), ANTH | Push Square §14 |
| 7 | Immigrantasma (red), Right Wing | Push Square §22 |
| 8 | President Blunt (blue), Right Wing | Push Square §9 |
| 9 | President Blunt (red), Right Wing | Push Square §7 |
| 10 | Right Wing (white), Right Wing | Push Square §5 |
| 11 | Remy Herbert (Bright Orange), Penetrators | Push Square §12 |
| 12 | Right Wing (bronze), ED Comics | Push Square §34 |
| 13 | Side Effect (Light Blue), ED Comics | Push Square §10 |
| 14 | Diddler (blue), Ratface | Push Square §6 |
| 15 | The Ratster (purple), Ratface | Push Square §19 |
| 16 | Ichiro Yamada (silver), Swingers | Push Square §23 |

Notes worth carrying into bundling:
- The two "Right Wing" faces are different cards in different sets (Right Wing-set white
  vs ED-set bronze) — kept distinct, exact slot ids in `STAGED.json`.
- President Blunt blue vs red are the same art with different borders — two distinct
  files, verified as different downloads (different sha256, different backgrounds).
- Right Wing (white) shows the face clearly but no pickup toast is visible in-frame;
  face + name + stats are fully legible, so it passes on the face itself.
- The 15 Push Square 900×506 wide held-up shots are the same format the v0.33.7 lane
  cropped to card bounds (`hidden_files/v0337-cardart/tools/crop-wide.mjs`). Staged here
  as originals; cropping is the bundling lane's job.
- No Panini physical-card designs were downloaded or staged. Charlie Spears is the
  in-game SLAKS inspection capture, not a Panini design.
- Malena (Deep Red) was NOT downloaded — it belongs to the cards-complete-set branch.

## FAILED / UNVERIFIED (1): Funny Bones (Orange), ED Comics — NO IMAGE EXISTS

`card-checklist:ed-comics-universe:funny-bones:orange` — **unverified, nothing staged.**

The audit said the face image is on the Push Square ED guide §27 but its URL was not
captured. That premise is now **disproved**: re-checked 2026-12-01 19:17 UTC two ways —
`browser.open` of https://www.pushsquare.com/guides/gta-6-ed-comics-universe-card-locations
(Images footnote jumps 11 → 13, no §27 image) and a raw-HTML curl (HTTP 200). The §27
body section is 1,284 characters and contains exactly ONE `<img>`: the guide's own
header hero (`images.pushsquare.com/efb6dd9fc93e1/1280x720.jpg`), which I downloaded and
looked at — it is the General Surgeon Pink card face reused as the page header, not a
Funny Bones image. "This is what it looks like:" occurs 4 times in the HTML (sections
#5, #10, #28, #34) — never in §27. The other four sections each carry 5 images; §27
carries none. The WIP guide's §27 entry is incomplete: its referenced pictures were
never uploaded. There is no URL to download, and a live-browser look cannot recover an
image that is not in the page source. Next step for this slot is a different source
(PowerPyx §35 screenshot is the audit's lead), not another Push Square re-check.

## Overlap check — NONE

`cards-complete-set` @ `bb5ab7aaf` (`~/workspace/.tmp-cards-complete-set`, read-only)
holds 270 art records / 265 distinct slots. None of the 17 slots is covered there. The
only slot it has that this worktree lacks is
`card-checklist:jack-of-hearts-dancers:malena:deep-red` — that branch's own item. No
staging was changed because of the overlap check.

## Slot check — all 17 exact, all missing here

All 17 faces matched to exact checklist slot ids (person + variant + set) in
`src/data/card-checklist.generated.ts`; all are `checklistSlot: true`; none has ANY
record (front or back) in this worktree's `src/data/card-art.generated.ts` (269 records /
264 distinct slots). No face was guessed.

## Files left uncommitted in this worktree

- `hidden_files/images-audit/cards-audit.md` (copy of the audit)
- `hidden_files/cards-17-faces/staged/` — 16 original image files
- `hidden_files/cards-17-faces/STAGED.json` — per-item manifest
- `hidden_files/cards-17-faces/STAGED.md` — this file

Nothing in `src/data` was modified, no builder was run, nothing was committed.

## RECONCILIATION — Vol 2 / Vol 3 / gta-nexus sample (Worker B, 2026-12-01 ~19:22 UTC)

**Result: ZERO new faces. Final bundle stays the 16 above. 269 → 285 records.**

Method: every face matched by person+variant+set against
`src/data/card-checklist.generated.ts` (597 items) and
`src/data/card-art.generated.ts` (269 records / 264 slots). Full per-face
table lives in `STAGED.json` under `reconciliation`.

- **Vol 2** (thedailycheckpoint, 30 Nov, 21 pictured — page re-fetched and
  confirmed): 20 already-covered (Dartanyon Pearson, Victor Maravilla,
  Carl Camp, Marquise Bernard, Santiago Lopez, Bingo Johnson, Laki Maivia
  Bronze, Lionel Taber, all 12 Backyard Wrestling), 1 already staged
  (Drake Silver). Robbie Stine "Certified Autograph" Panini design
  excluded — not an in-game face.
- **Vol 3** (thedailycheckpoint, 1 Dec, 19 pictured — parent's live-browser
  read 19:14–19:20; re-fetch failed on a transient network error, not
  retried): 18 already-covered (Delights Harley/Thelma/Tracy/Vicki, all 8
  JoH, all 6 Nine1Nine), 1 no-slot (Officer XXX — no checklist row at all,
  neither slot nor extra).
- **Malena warning — resolved**: Pink and Deep Red are SEPARATE slots (both
  checklistSlot:true; Deep Red alias "dark red"; plus a Purple slot and a
  Red extra). Vol 3 shows Malena (Pink) only, already covered. Deep Red is
  NOT pictured in Vol 3 — nothing bundled for Malena; the complete-set
  lane's Deep Red stays theirs.
- **Naming notes — resolved**: checklist uses "Aimie" only (gta-nexus "Amie
  (Pink)" pin is the same slot, already covered). JoH "Red" is an extra;
  "Deep Red" is the real slot.
- **gta-nexus sample** (map text fetch, 4194 lines; raw HTML curl HTTP 403;
  pin outlink opens the JS map app, no photo URL): Vicki already-covered;
  Kyle Lewicki already-covered (all 3 variants have fronts, pin 418's
  variant unlabeled but moot); Rion Yapa VARIANT-UNDETERMINED (pin 366 has
  an image, no variant label; 3 real slots unpictured; URL unretrievable)
  — not bundled; Dimitri Petrov UNRETRIEVED (single Standard slot, variant
  determined; pin 362 flagged "Image available" but no URL retrievable via
  text fetch) — not bundled, do not block; the full 171-pin live-browser
  pass may retrieve it.
- **Bonus find (not in the sample)**: gta-nexus pin 265 "Funny Bones — Image
  available — At the top of the water tower" matches the audit's PowerPyx
  Orange spot, but the image URL is unretrievable and the pin carries no
  variant while Funny Bones has 3 real slots (Light Blue, orange, pink).
  NOT bundled — follow-up for the live-browser 171-pin pass.
