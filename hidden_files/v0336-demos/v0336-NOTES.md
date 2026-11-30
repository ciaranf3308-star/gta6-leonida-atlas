# v0.33.6 icons lane — completion notes (2026-11-30)

## What shipped (branch `v0336-icons`, worktree `~/workspace/gta6-leonida-atlas-icons2`)
- `63a48d497` — bespoke ViceWire SVG icon set: `src/features/map/vicewire-icons.tsx`
  (79 literal glyphs, one 24×24 grid, 2px stroke, round caps/joins) +
  `scripts/measure-v0336-legibility.mjs`.
- `6e53b92d5` — rewire + teardrop pins: `src/features/map/place-icons.tsx`,
  `src/features/map/map.css`, `src/app/Sidebar.tsx`, `src/app/categories.ts`,
  `src/features/map/layers.ts`, tests + probes updated (new-rule checks only,
  nothing weakened).
- This commit — serving fix + evidence: `scripts/serve-v0336-preview.mjs`,
  `hidden_files/v0336-demos/probe-run.log`, `side-by-side.html/png`.

## The set (kind → glyph, colour)
cards card #6FB7E8 · loot-box lootbox #F2C230 · drug-stash pill #7C3AED ·
waink camera #A9805B · scoop container #2EC4B6 · meteorite meteorite #5A6470 ·
hoops hoop #F28C28 · murals spraycan #A06CD5 · flamingos flamingo #F27FB0 ·
watches watch #8A919E · meditations lotus #58B368 · magazines magazine #5B8DEF ·
treasure chest #E8B64C · easter-eggs egg #A8D94A · bottles bottle #4AD0D8 ·
underwater fish #2E6FB0 · vehicles car #E5484D · breakable home #E07A5F ·
gyms dumbbell #ff8a5c · equipment kettlebell #7ddb8a · weapons pistol #c9a9ef ·
gang-op crown #ff8f8f (regions only, never pins).
Shop kinds (for the v0.33.5 shops lane to reconcile): store awning, scissors,
shirt, shoe, pawn (three balls), cart, arcade (joystick), bank, fuel, food
(cloche), pizza, bar (martini), wine. No two kinds share a glyph; no two
share a colour (test-strengthened from the old glyph+colour pair rule).
Teardrop pins: saturated face + white glyph, tip points down, glyph head on
the latlng, `iconAnchor [24,24]` unchanged — probe position tolerances hold.

## Legibility (measured, not eyeballed)
`scripts/measure-v0336-legibility.mjs` renders every glyph at 24px and 48px
in teardrop pins + raw on white, screenshots at 390px DPR 2.
Round 1 found hoop unreadable, spraycan reading as a bottle, flamingo as an
ostrich, hardhat ≡ cloche, palmtree as a "Y" — all five redrawn in round 2.
Round 2 sheet (`legibility-48.png`, `legibility-24.png`, `legibility-raw.png`,
`palmtree-check.png`): all 79 glyphs read at 48px and at 26px faces.
Weakest at 24px (honest nits, not failures): shoe (flat silhouette), hoop
(ball+net dense), pizza (plain triangle out of context).

## Serving trap — vite preview does NOT serve under the base
`vite preview` serves dist/ at the ROOT (`/assets/...` 200) while the built
app asks for `/gta6-leonida-atlas/assets/...` — every base-path request gets
the 4562-byte SPA fallback index.html (documents) or a 404 (script fetches;
`Sec-Fetch-Dest: script` alone reproduces it). Stale service worker was
excluded by a fresh-profile test. Same failure class as v0.33.4.
Fix: `scripts/serve-v0336-preview.mjs` (node static server, strips the base
prefix, SPA fallback for navigations only, asset fetches 404 honestly).
Running on 4330 / 4336 / 4338. **Any future lane that serves a build for
probes must use this script (or an equivalent base-stripping server), not
`vite preview`.** The `preview`/`start` npm scripts are fine for a human
clicking around at `/` but break every probe that loads the app under base.

## Build (v0.33.6, one command, 2026-11-30 09:29)
`ATLAS_BASE_PATH=/gta6-leonida-atlas/ npm run build` — bundle
`index-CDPObkEL.js` (1,312.87 kB, gzip 320.60 kB), sw.js present, cache
`atlas-b40404d5-91917746ac86`, offline core 41 files, base
`/gta6-leonida-atlas/`, graded tiles present in dist.

## Regression gate (full set, v0.33.6 dist)
- tsc clean; lint 0 errors; vitest 1554/1554 over 140 files.
- icons probe 29/29 · Lane A --after 14/14 · Lane B 21/22 (Hamlet 12.6px,
  known v0.33.4 exception — Ratface card vs fbrito-only Yellow Loot Box #12,
  8.9u apart; moving either would invent a position) · Lane C 31/31 ·
  Lane D 23/23 · Ask chat ALL PASS + QA 10/10 + Ask cards 40/40 ·
  banner 8/8 · regions 41/41 (28 + r8b 7 + pillstate 6) · Demo C 16/16 ·
  small 10/10 · kill-switch 3/3 · labels 65/65 · v0333 probe 37/37 ·
  import-demo 50/50.
- Full log: `hidden_files/v0336-demos/probe-run.log` (parts 1–3).

## Acceptance demos (LOOKED AT, 390px DPR 2)
- (a) Rialto user framing `hidden_files/v0331-demos/v0331-a-user-zoom.png` —
  every kind instantly distinguishable; teardrop tips down, glyph heads on
  spots. Pre-existing: "RIALTO ISLANDS" label half-covered by pins,
  "Vespucci Mansion · likely area" pill overlapping pins.
- (b) Street zoom `hidden_files/v0333-data/v0333-b-street-six-kinds.png` —
  car/magazine/pill/lootbox/flamingo at 48px faces, each reading at a glance.
- (c) Island zoom `hidden_files/v0331-demos/v0331-a2-island-zoom.png` —
  26px faces still read (car, lootbox, hoop, flamingo, camera, watch,
  container, home); the Rialto cluster is a dense pile of overlapping
  teardrops at All-on island zoom (data density, not an icon failure).
- Side-by-side vs locked gtatown reference
  (`workspace/user/files/1000017696_7_8ttj.png`):
  `hidden_files/v0336-demos/side-by-side.png` (+ `.html` source).
  Ours: bigger/saturated/bolder pins, white literal glyphs, sharper basemap
  with crisp footprints/roads/bridges, house/road text labels gtatown lacks.
  Glyph parity: car ≈ steering wheel, hoop ≈ basketball, lootbox cube ≈
  yellow cube, flamingo ≈ pink bird, magazine ≈ blue book, card ≈ pale card.

## Known issues carried (not icon failures)
Hamlet 12.6px overlap (above) · Delights "3 are near delights" line ·
Ajax/Y-Hotel near-touch · label clipping · Vespucci pill overlap ·
John Morgan pair (coincident, tap chooser handles it) · crowns held for the
opportunity model · keyed Ask path on-device owed.

## Deploy recommendation
READY to merge into `spoiler-free-pwa` — the ship lane merges and deploys;
no version bump in this lane. No deploy from here.
