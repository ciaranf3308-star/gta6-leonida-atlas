# v0.33.8 declutter lane — notes

Branch `v0338-declutter`, worktree `~/workspace/gta6-leonida-atlas-declutter`,
base `e212df10f` (live v0.33.7). No deploy, no version bump.

## The problem (measured)

At the user's exact framing (zoom −0.5, All on, 14 AI-typed houses seeded),
`scripts/check-v0338-pile.mjs` (copy of the v0335 pile probe, plus face
rects saved in the JSON):

- **Before: 16 markers, 23 overlapping face pairs, 13/16 faces touching,
  RIALTO ISLANDS pill overlapped by 5, Vespucci pill by 1, 0 page errors.**
- Face AABB is 45.3px: a 32px teardrop rotated −45° (32·√2).
- The pile is two near-coincident knots: Anthony Ross + 2 cars (anchors
  1.4–5.4px apart) and Noah Marcus + Drive Shaft 2 (3.2px), Book +
  Ashure Chrono (4.1px). The rest sit 24–40px apart.

## Simulation (offline, from the baseline face rects)

The simulator reproduces the baseline exactly (23 pairs, 13 faces,
pills [5,1]), so the predictions are trustworthy:

| candidate | pairs | touched | pills | note |
|---|---|---|---|---|
| T32 baseline | 23 | 13/16 | [5,1] | |
| T28 | 18 | 13/16 | [5,1] | |
| T24 teardrop | 12 | 11/16 | [4,1] | glyph 13px |
| T20 | 11 | 11/16 | [3,1] | glyph ~11px, mushy |
| T18/T16 | 7 | 10/16 | [2,1] | glyph ~10/9px, too small |
| R32 roundel | 12 | 11/16 | [4,1] | glyph stays 17px |
| R24 roundel | 7 | 10/16 | [2,1] | glyph 13px |
| cards R32 + others R24 | **8** | 10/16 | [3,1] | cards 17px, others 13px |
| cards T32 + others T24 | 14 | 12/16 | [4,1] | |
| all D12 dots | 5 | 7/16 | [2,0] | icons gone — rejected |
| cards T24 + others D12 | 5 | 7/16 | [3,0] | icons gone for 14/16 — rejected |

The floor for any same-shape size is 5 pairs: the coincident knots
(anchors 1.4–5.4px apart) overlap even as 12px dots. Reaching 0 would
need moving pins (forbidden) or collapsing them into a stack badge
(rejected — see below).

## Chosen approach: zoom-banded compact pins

- **Band:** `ISLAND_DOT_ZOOM_MAX < zoom < COMPACT_PIN_ZOOM_MAX`
  (−2.5 < zoom < 0.5). New constant + pure helper `isCompactPinZoom`
  in `place-icons.tsx`. Street zoom (≥ 0.5) and hero zoom (≤ −2.5)
  are untouched.
- **In the band:** pin faces become roundels, not teardrops. Cards stay
  32px (17px glyph); every other pin shrinks to 24px (13px glyph —
  the measured legibility floor, same as the is-unnamed precedent).
- **Cards paint on top:** `zIndexOffset` 1000 for card pins in the
  compact band only (clears max layer order 80×5 = 400, stays below
  the selected pin's 1500). At street/hero zoom the layer order stands.
- **Measured after: 8 pairs (−65%), 10/16 faces touching, pills [3,1],
  0 page errors.** Cards render 32×32, others 24×24 (probe-verified,
  re-run stable).

## Why the roundel, not a smaller teardrop

The rotation is what inflates the footprint: a 32px roundel (AABB ~34)
is the same size on screen as a 24px teardrop, with a full 17px glyph
instead of a 13px one. The glyph does the reading at this zoom, not
the point — and the v0.33.4 roundels were fine visually; the complaint
then was icon ambiguity, which the bespoke glyphs fixed. Below street
zoom the pin reads as a roundel; the full teardrop returns at street
zoom. The map at his framing keeps the bespoke icons, just smaller —
nothing is hidden, nothing moves.

## Rejected

- **Dots below street zoom (all D12, 5 pairs):** deletes the icons at
  exactly the zoom he uses. The bespoke-icon work exists so icons read
  at a glance at his framing.
- **Stack badge / collapsing coincident pins:** hides gameplay pins
  behind a tap, contradicting the hard constraint and the v0.33.1
  precedent (gameplay pins never cluster). The existing tap chooser
  already handles coincident pins (Kandi/Cyrus) — tapping works, the
  visual pile is what this lane fixes.
- **Moving the RIALTO ISLANDS / Vespucci pill:** the pill sits on its
  area centroid by a deliberate rule ("nothing is moved off its
  centroid", MapView geo-label effect); suppressing it would remove
  the region name he wants to see. The compact band takes the pill
  from 5 → 3 overlapping pins as a side effect; reported honestly,
  not fixed by moving chrome.

## Non-issue found and cleared

The 16th face ("Rialto Islands", 33.9px before, 24px after) is an
**is-unnamed** "?" place displaying its area name — NOT a region
marker (no is-region marker renders at this framing). Before it was
a 24px teardrop (24·√2 = 33.9 AABB); now a 24px roundel. Same size,
no pile impact, and the `:not(.is-region)` exclusion in the compact
CSS is intact (verified via the probe's markerClass dump).

## Files changed

- `src/features/map/place-icons.tsx` — `COMPACT_PIN_ZOOM_MAX = 0.5`,
  `isCompactPinZoom(zoom)`.
- `src/features/map/marker-icon.ts` — `cardPin` param → `is-card-pin`
  class on the DivIcon.
- `src/features/map/MapView.tsx` — `is-compact-zoom` class on the map
  view (via `isCompactPinZoom(zoom)`), `isCardPin` from
  `kindForPlace(stylePlace) === 'cards'`, card z-bump (1000) in the
  compact band only.
- `src/features/map/map.css` — compact-band rules (24px roundels,
  13px glyphs, counter-rotation/offset reset; 32px/17px for
  `.is-card-pin`; dots and regions excluded).
- `tests/unit/place-icons.test.ts` — band-boundary tests + dot-rule
  regression test (2 new tests).
- `scripts/check-v0338-pile.mjs` — lane probe (v0335 pile probe +
  face rects + marker classes saved; OUT → goal `hidden_files/v0338-demos/`).
- `scripts/debug-v0338-region.mjs` — one-off debug (region-marker
  class check; superseded by the markerClass dump in the pile probe).
- `hidden_files/v0338-demos/tools/run-regression.mjs` — v0.33 gate
  runner copy (shops + pile probes added; serves on 4330/4336/4338).

## Harness notes

- Graded tiles are git-ignored and live only in the main tree:
  symlinked `public/assets/gta6-leonida-atlas/tiles/graded` from the
  main tree into the worktree before building (else 56 tile 404s).
  Rebuilt dist has SW cache `atlas-b40404d5-c99d825f9da1` = live v0.33.7
  before the lane change; after-change build is `index-1NVqUppz.js`.
- The v0.33.7 ship's stale serves on 4330/4336/4338 (pids
  10707/10708/10709) were killed by PID (they served the shipped
  build; the filters lane spawned after they were up, so it cannot
  be using them) and replaced with this worktree's
  `serve-v0336-preview.mjs` on the same ports — the hardcoded-port
  probes (demo-c 4336, demo-small 4330+4338) need a server there.
  Verified all three serve `index-1NVqUppz.js`.
- Wipe `~/.v032-profiles/demo-c*` immediately before the regression
  run (shared-profile contamination, per the v0.33.5 ship).

## Gate outcome (2026-11-30, all on the after build `index-1NVqUppz.js`)

- **tsc clean. Lint 0 errors, 4 pre-existing warnings** (untouched
  scripts only). The 3 lint errors on the first run were all in the
  one-off `debug-v0338-region.mjs`, deleted — no behaviour change.
- **Vitest 1606/1606 over 142 files, one clean run** (1604 baseline
  + 2 new band tests), 428s.
- **Pile re-verified in the gate run: 16 markers, 8 overlapping
  pairs, 10 faces touching, pills [3,1], 0 page errors** — the
  after-state reproduces exactly (`v0338-after-pile.json/.png`).
- **Street zoom verified by eye:** the icons probe's (b) shots
  (`v0331-b-anthony-ross.png`, `v0331-b-noah-marcus.png`) show full
  teardrops, full-size glyphs, each pin on its own building — the
  compact band is off at 0.5 and the pile is gone at street zoom.

### Two runtime restarts mid-gate — batched re-runs

The runtime restarted twice during the gate (first ~6.5 min into the
full runner, second ~10.7 min into the re-run), killing the runner
both times. Recovery: the runner's per-probe stdout lines survive
(a redirect is the incremental record), serves were restarted by PID
check, demo-c re-wiped, and the runner was given an argv filter
(`node run-regression.mjs <names…>`, batch mode appends to
`regression.log`) so the gate ran in three batches instead of one
30-min process. Pre-restart results (icons 29/29, lane-a 14/14)
were saved in `regression-runner-stdout-pre-restart.log` and
re-passed on the re-run.

### Regression table (final, after re-runs — see `regression.log`)

| probe | result | note |
|---|---|---|
| icons | 29/29 | passed twice (pre- + post-restart) |
| lane-a | 14/14 | passed twice |
| lane-b | 21/22 | Hamlet-only — the known 12.6px wart, unchanged |
| lane-c | 31/31 | first run: goto timeout (cold server); re-run green |
| lane-d-demo | 23/23 | batch run showed 16/17 (load artifact); re-run 23/23 |
| lane-d-text | PASS | 1809 words, longest 12w |
| ask-chat | ALL PASS | |
| ask-qa | 10/10 | |
| ask-cards | 40/40 | |
| banner | 8/8 | |
| regions | 41/41 | |
| demo-c | 16/16 | |
| small | 10/10 | first run: screenshot timeout; re-run green |
| killswitch | 3/3 | |
| labels | 65/65 | first run: goto timeout; re-run green |
| v0333 | 37/37 | |
| import-demo | 49/50 | see below — pre-existing, baseline-matched |
| shops | 24/24 | |
| cardart | PASS | 0 overflow, 0 console errors |
| pile | PASS | 8 pairs, reproduced |

Every first-run failure except lane-b's Hamlet wart and import-demo's
D1 was a load timeout (goto/screenshot) that passed on re-run — the
documented concurrent-lane load class (the filters lane was running
its own gate throughout: lane-b, lane-c, labels, ask-chat observed
concurrently; memory hit 6.8/7.9GB, swap in use).

### import-demo 49/50 — pre-existing, NOT a declutter regression

Three runs on this build: 49/50 (D1 Amber checkbox), page crash in
A2 (`expandDelights`), target crash in A2 (`markerLabels`) — the
crashes while the filters lane ran probes concurrently. The third
crash (`locator.innerText: Target crashed`, rerun3) has a sharper
cause: at 17:07 the *collections* lane
(`~/workspace/gta6-leonida-atlas-collections`) seized ports
4330/4336/4338 for its own serves, killing this lane's serves
mid-probe — the ports now serve its bundle `index-NTYBq3kP.js`, not
this lane's. The D1 check
reads `isChecked()` 1.2s after the native click and got `false`
while the very next check passed (Delights 1/18 found): the DOM
checkbox and the app state disagree after a sheet re-render — the
input is not reflecting the collected state. **A/B against the
unmodified v0.33.7 baseline** (main tree dist, `index-DN7RHAKv.js`,
served on 4360, same probe, `import-demo-baseline.log`): **49/50,
the identical D1 failure**. My change cannot cause it — the baseline
has no compact CSS at all. An auto-waiting assertion would not fix
it either (the DOM stays unchecked after the re-mount), so no probe
tweak and no out-of-scope app fix in this lane. The ship lane can
take the checkbox-wiring fix or leave the known flake; either way
the declutter lane introduces no regression here.

## Grade: 8/10 (sandbox)

The pile at his framing is visibly decluttered — cards read first,
every other pin is a separate legible roundel, nothing hidden, nothing
moved, street zoom untouched (full teardrops verified by eye). The two
points off: the RIALTO ISLANDS pill is still partly covered ("RIALTO
IS…NDS", 3 pins) and the coincident knots still overlap (the 5-pair
floor — only a stack badge or moving pins would clear it, both
forbidden). His on-device verdict is the only final mark.
