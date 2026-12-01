# Vehicle Hub — data + pictures lane research (2026-12-01)

Build lane (branch `vehicle-hub`). No hub UI, no version bump, no
deploy. Catalogue + staged pictures + manifest + generated data +
coverage docs, committed.

## 0. Sources

Primary (everything below comes from here unless stated):
- **gameta.gg** — list pages
  `https://gameta.gg/gta6/vehicles/` (index, 558 total),
  `.../vehicles/cars/`, `.../bikes/`, `.../boats/`,
  `.../aircraft/`, `.../service/`, `.../standout/`; plus all 277
  per-vehicle pages `https://gameta.gg/gta6/vehicles/<slug>/`.
  Raw HTML was fetched with curl (2026-12-01 ~16:25–16:35) and
  parsed locally — list cards carry slug, image path, maker/class
  tag and short name; per-vehicle pages carry full name, Maker /
  Class / Style / Era, tracker, the money paragraph (sell +
  register prices), the intro paragraph (where-to-find), the
  "Standout versions of the X" count, the parked-spot count, and
  the hero image (og:image, also the page's `<img>` with matching
  alt text).

Reference only (never a picture source, never imported as data):
- **GTABase** (`gtabase.com`, per-model pages at
  `/vehicles/gta-6/<short-slug>`, e.g. `/vehicles/gta-6/mallard`)
  — "Can Be Registered" field only. Its vehicles page carries an
  explicit notice prohibiting copying/scraping a substantial part,
  so no GTABase pictures were fetched at all. Slug guessing mostly
  404s; the readable sample was: MTL Packer Yes, Hauners Rhino
  Tank No, Lapwing Mallard Unknown, Walter Cruiser Unknown,
  Clarion No, Taxi page = the Vapid Stanier G2 Taxi variant
  (Unknown).
- **thegameswiki.com** (How to Keep and Register Stolen Cars) —
  blanket rule "only cars and motorcycles can become personal
  vehicles; bicycles cannot be registered; police cars, ambulances
  and taxis cannot" — corroborates the shape of the gameta.gg
  result (cars/motorcycles Yes, taxi/emergency No) but conflicts
  with gameta.gg on boats and most bicycles; per-model gameta.gg
  data wins, conflicts flagged in COVERAGE.md.
- **digitalnexus.pl** (Plane and Helicopter locations, citing
  GTABase) — "GTABase confirms planes and helicopters can't be
  registered" — conflicts with gameta.gg's Lapwing Mallard
  ($32,750 tracker price); GTABase's own per-model Mallard field
  reads Unknown, so no direct contradiction; flagged.
- **gta.exputer.com, gta6info.com, gta6database.com, gamemapa.com**
  — spot corroboration only (Futo: Karin, Coupe, $4,750 register;
  Taxi: Vapid Stanier G2).

## 1. Method (so the next lane can re-run it)

1. Fetched the 6 gameta.gg list pages; parsed the vehicle cards
   (`<a href="/gta6/vehicles/<slug>/" class="vc">`): 157 cars,
   29 bikes, 28 boats, 16 aircraft, 47 service, 281 standout —
   exactly the research's 277 + 281.
2. Fetched all 277 per-vehicle pages; parsed with vocabulary-
   scoped label lookup (a `Class`/`Style`/`Maker` label only counts
   when the next line is in the known vocabulary — the
   customisation part list reuses the word "Style" followed by part
   names, which polluted the first unscoped pass).
3. registerable: "Can't register this vehicle" anywhere in the
   page text → No; else a "Registration fee" label or a tracker-
   price sentence ("makes it yours for $X", "Registering it …
   costs $X", "For $X, a Pay 'n' Spray fits a tracker") → Yes.
   Result 247 Yes / 30 No / 0 unknown.
4. sellValue: the facts block's "Sell value $X" first, else the
   money paragraph's first sell clause (Moses "fetches/buys/pays"
   preferred, else Pay 'n' Spray "sells/buys/pays"). 28 nulls,
   each verified to have zero `$` amounts on its whole page.
5. standoutCount: "Standout versions of the X" number, fallback
   count of names under "Standout version(s)". Sum = 281.
6. Images: each page's og:image (== hero img src). Downloaded all
   277 raw files (6,098,264 bytes). Verified: all valid webp,
   all 512×256, all 277 sha256 distinct, sizes 12,086–42,942
   bytes. The srcset's 1536w render was downloaded for the Futo
   and measured 512×256 too — the site serves 512×256 at every
   width; there is no larger original.
7. Visual confirmation: 14 labelled contact sheets (4×5, grouped
   by category then slug), every tile eyeballed 2026-12-01: each
   shows a distinct vehicle render of the right kind; no blanks,
   no placeholders, no wrong-kind images, no duplicates.
8. Maker: page "Maker" field (74) else name-prefix derivation
   (203) with the documented exceptions (Taxi → Vapid, see
   COVERAGE.md). 74 distinct makers in the catalogue.
9. GTABase reference spot-checks as in §0; two conflicts kept on
   the primary source and flagged (Mallard, Clarion).

## 2. Per-category sub-classes (all from the pages)

- Cars (Class field): Sedans 29, Muscle Cars 26, SUVs 23, Coupes
  18, Pickups 17, Vans 14, Sports Cars 13, Supercars 9, Off-Road
  Vehicles 8.
- Bikes (Style field → gameta.gg's 16/7/4/2): motorcycle 16 (Dirt
  Bike 5, Chopper 4, Sports Bike 4, Superbike 3), bicycle 7
  (Style "Bike"), scooter 4, quad bike 2.
- Watercraft (Style field): Powerboat 11, Workboat 4, Riverboat 3,
  Personal Watercraft 3, Speedboat 3, Yacht 3, Kayak 1 (no Style
  on the page; subClass `kayak`).
- Aircraft (Style field): Jet 4, Plane 6, Helicopter 6.
- Service (Class field): Trucks 11, Utility Vehicles 9, Military
  Vehicles 8, Emergency Vehicles 7, Industrial Vehicles 6,
  Transport Vehicles 6.

## 3. Files produced

- `src/data/vehicles.generated.ts` — 277 records (see header for
  the field rules). `spawnPinIds` empty in v1.
- `public/assets/vehicles/<slug>.webp` — 277 bundled pictures.
- `hidden_files/vehicle-art/staged/<slug>.webp` — pristine
  originals, byte-identical to the bundled files.
- `scripts/vehicle-art-manifest.json` — one record per file
  (itemId/kind/title/view/sourceSite/sourcePage/imageUrl/
  localFile/how/note/bytes/sha256/format).
- `scripts/build-vehicle-art.mjs` → `src/data/vehicle-art.generated.ts`
  (`VEHICLE_ART_FILES`, `VEHICLE_ART`, `VEHICLE_ART_COVERAGE`).
- `scripts/remove-vehicle-art.mjs` — takedown (`--ids` / `--all --yes`).
- `hidden_files/vehicle-art/research.json` — full per-vehicle
  parse (page fields, money paragraph, intro, spots, standout
  count, derived maker + subClass).

## 4. What was NOT done (for the app lane)

- No hub UI, no navigation, no Collections wiring, no
  driven/registered state, no version bump, no deploy.
- No base-model map pins (none exist as a verified source).
- No standout catalogue (phase 2) and no standout pictures.
- No lazy-load wiring (app lane) — but the byte total is flagged
  in COVERAGE.md and the files stay out of the service-worker
  offline core by the existing precache filter (js/css/woff2 only).
