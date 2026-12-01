# Standout pictures + hub section — data lane research (2026-12-01)

Phase 2 of the Vehicle Hub (branch `standouts-pictures`, off the
v0.34.4 hub). Catalogue + staged pictures + manifest + generated
data + coverage docs, committed. No version bump, no deploy — the
ship step bumps once for the whole complete-the-set job.

## 0. Sources

Primary (everything below comes from here unless stated):
- **gameta.gg** — the standout list page
  `https://gameta.gg/gta6/vehicles/standout/` (281 cards, 25 themed
  groups) plus all 281 per-variant pages
  `https://gameta.gg/gta6/vehicles/<slug>/`. Raw HTML was fetched
  with curl (2026-12-01 ~18:10–18:20) and parsed locally. List
  cards carry slug, image path, group tag, short name and maker
  icon; per-variant pages carry full name, Maker / Class / Based on
  / Era / Model year / Seats / Drive train / Weight / Gears, the
  "Getting it" table (Tracker / Security / Registration), the
  where-to-find line, the parked-spot count or area lead, and the
  hero image (og:image, also the page's `<img>` with matching alt
  text).

Reference only (never a picture source, never imported as data):
- The base catalogue itself (`src/data/vehicles.generated.ts`, 277
  models) — the "Based on" link of every Standout page resolves
  against it, and registerable is derived from it where the page
  states nothing (see §2). GTABase was NOT consulted in this lane:
  its pictures were already excluded by the base lane, and nothing
  here needed its reference fields.

## 1. Method (so the next lane can re-run it)

1. Fetched the gameta.gg standout list page; parsed the variant
   cards (`<a href="/gta6/vehicles/<slug>/" class="vc" id="<slug>">`):
   281 cards, 25 groups, counts matching the research exactly
   (Leonida Man 30, Retro 20, Ultra-Luxe 19, Street Racer 17,
   All-Terrain 17, Fine Art 17, Girlypop 16, Blinged Up 15, Ripped &
   Shredded 13, Patriot 12, Race Bikes 11, Hot Rods 10, Swamp Style
   10, DriveShaft Famous 8, Clout Chaser 8, Stock Car 7, Chopper 7,
   Demolition Derby 6, Mudder 6, Topper 6, Pedal Power 6, Donks 5,
   Lowriders 5, Law & Order 5, Throwback 5). Zero duplicate slugs,
   zero duplicate names, zero slug collisions with the 277 base
   slugs — so Standout art lives flat in `public/assets/vehicles/`
   beside the base art.
2. Fetched all 281 per-variant pages; parsed with
   `hidden_files/vehicle-art-standouts/tools/parse-standout-pages.py`
   (see the script header for the field rules). The parse caught
   three page-shape variants and they are all handled, not smoothed
   over:
   - the find line is the first `<p class="line">` (exact class);
     the intro sentence is a different element (`<p class="line
     ans">`). 240 pages carry a find line; 41 carry only the intro
     line ("The X is a standout vehicle in GTA 6. Built on the Y, it
     is one of a kind.") — recorded as `whereToFindSource:
     'intro-line'` in research.json, shown as-is in the hub.
   - the parked-spot count has three phrasings ("is parked at N
     spot", "The map shows the X at N spot", "You can find the X at
     N spot on the map"), with the number sometimes in a `<b>` and
     sometimes plain text in the lead paragraph. 227 pages publish
     a count (222 × 1 spot, 4 × 2, 1 × 3); 54 publish none — those
     pages show only a vague area lead ("Somewhere in Port Vice
     City.") and no map image. A null parkedSpots is an honest
     null; the area lead is recorded as `mapLead` and is NOT used
     as a pin (a vague area is not a position).
   - the "Getting it" table carries a Registration row ONLY when
     the answer is No ("Can't register this vehicle", 15 pages).
     One page (independence-boomazoom) has no "Getting it" section
     at all.
3. registerable: page fact where the page states one (15 × No);
   derived from the base model everywhere else (266). The 15
   explicit-No pages ALL have non-registerable bases (15/15
   agreement) — the derivation and the page facts never contradict
   each other anywhere they overlap. The 266 derived values are an
   in-game-verification candidate, flagged in COVERAGE.md.
4. Base link: every page's "Based on" anchor resolves to a base
   catalogue id (281/281, 0 unlinked). The page's base NAME agrees
   with the catalogue name on all 281 (the builder fails loudly on
   a mismatch).
5. Maker: the page's Maker fact on all 281 (19 list cards lack a
   maker icon; the pages supply it — no derivation was needed).
6. Images: each page's og:image (== hero img src, == list-card
   image). Downloaded all 281 raw files with
   `tools/download-standout-images.py`. Verified: all valid webp,
   all 512×256, all 281 sha256 distinct (and distinct from the 277
   base files). Same 512×256-at-every-width behaviour as the base
   lane — no larger original exists; no upscale was done.
7. Visual confirmation: labelled contact sheets (5×4, grouped by
   group then slug), every tile eyeballed 2026-12-01: each shows a
   distinct vehicle render of the right kind for its variant; no
   blanks, no placeholders, no wrong-variant images, no duplicates.
   See COVERAGE.md for the sheet count and the eyeball verdict.
8. Catalogue: `scripts/build-standout-catalogue.mjs` resolves
   research.json against the base catalogue and writes
   `src/data/standouts.generated.ts` (281 records, `standout:<slug>`).
   Art: `scripts/append-standout-art-manifest.mjs` appends the 281
   records to the SAME vehicle-art manifest (kind 'standout'), then
   the existing `scripts/build-vehicle-art.mjs` (extended to 558
   coverage) regenerates `src/data/vehicle-art.generated.ts` — one
   pipeline, one takedown script (`remove-vehicle-art.mjs` works
   unchanged: it deletes by `localFile`).

## 2. Per-group counts (all from the pages)

Leonida Man 30, Retro 20, Ultra-Luxe 19, Street Racer 17,
All-Terrain 17, Fine Art 17, Girlypop 16, Blinged Up 15, Ripped &
Shredded 13, Patriot 12, Race Bikes 11, Hot Rods 10, Swamp Style
10, DriveShaft Famous 8, Clout Chaser 8, Stock Car 7, Chopper 7,
Demolition Derby 6, Mudder 6, Topper 6, Pedal Power 6, Donks 5,
Lowriders 5, Law & Order 5, Throwback 5 = 281.

## 3. Files produced

- `src/data/standouts.generated.ts` — 281 records (see header for
  the field rules). `spawnPinIds` empty — pin linking is a later job.
- `public/assets/vehicles/<slug>.webp` — 281 bundled pictures.
- `hidden_files/vehicle-art-standouts/staged/<slug>.webp` — pristine
  originals, byte-identical to the bundled files.
- `scripts/vehicle-art-manifest.json` — +281 records (kind
  'standout'); `src/data/vehicle-art.generated.ts` regenerated to
  558 coverage by the extended `scripts/build-vehicle-art.mjs`.
- `scripts/build-standout-catalogue.mjs` + `scripts/append-standout-art-manifest.mjs`
  — the two new build steps (both committed, both re-runnable).
- `hidden_files/vehicle-art-standouts/research.json` — full
  per-variant parse (page fields, where-to-find + source, parked
  spots, map lead, base link, tracker/security/registration).
- `hidden_files/vehicle-art-standouts/tools/` — the parse +
  download scripts, committed for re-runs.
- Hub UI: `src/features/collections/Vehicles.tsx` (Base models /
  Standouts sections, own counts each) + `vehicles.ts` (group
  chips, standoutCounts, findHubVehicle) + `record.ts`
  (setVehicleMark accepts `standout:` ids) + `Collections.tsx`
  (state filter accepts both prefixes; photo opener takes a hub
  row). Tests in `tests/unit/vehicle-hub.test.ts`; probe in
  `scripts/check-v0345-standouts.mjs`.

## 4. What was NOT done

- No base-model map pins (none exist as a verified source).
- No fbrito standout-spawn pin linking: the 439 pins (140
  vehicle-spawn + 299 standout-vehicle) are approximate spawn
  points with fbrito/community titles; matching them to these 281
  variants is a separate mapping job and is NOT in this lane.
  `spawnPinIds` stays empty on both catalogues.
- No version bump, no deploy, no merge into spoiler-free-pwa.
- No lazy-load change: the hub already lazy-loads per view, and
  the webp files stay out of the service-worker offline core by
  the existing precache filter (js/css/woff2 only).
