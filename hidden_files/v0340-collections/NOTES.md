# v0340-collections — lane notes (2026-11-30)

Branch `v0340-collections`, from live v0.33.7 `e212df10f`. No deploy, no
version bump — the ship lane merges and decides the version (v0.33.10
expected, after declutter v0.33.8 and filters v0.33.9).

## What the user asked (2026-11-30 16:16 GMT)

Progress "and all" is confusing — "What's the fucking huge confirmation
block doing there with ai footnotes everywhere. If an app needs footnotes.
It's user experience is bad." He wants: collections, where they are on
the map, the scraped picture, and the location in plain text.

## Audit (hidden_files/v0340-collections/AUDIT.md, commit fdf3ced4a)

- The huge confirmation block was TWO blocks: `MatcherPanel` ("Match the
  unplaced cards", on top of Collections — every row with "% sure ·
  reasoning", "Source:" link, 4 buttons, over 83+ unmapped slots) and
  `CompletionPanel` on the Progress tab (Recorded/Reconciled/Estimated,
  19 category rows each with a number input, 18 set rows, CC BY footnote).
- Footnote/confidence/citation inventory: MatcherPanel, FindCardButton,
  CompletionPanel, Journal rows, Album ("Card photo:" captions + licence
  intro), RecordList, ProgressPanel, ScreenshotMatchPanel.
- 8 redundant surfaces over the same card/place data: Journal, Album,
  CompletionPanel, RecordList, Progress-by-layer, SavedPlaces, AddToMap,
  PlaceDetails (map sheet, out of scope), ScreenshotMatchPanel.

## Rebuild (commits ef4b52545, 7151d7f6f, ddcee8a97)

One Collections flow: sets → cards → card detail. Bottom nav is Map /
Collections / Ask — Progress is GONE (stored 'progress' falls back to
'collections'). No List/Album switch. Card detail shows exactly: scraped
picture (front/back flip), name/set/tier, location in plain text, Show on
map, Mark found/Unmark, Not here (candidate pins only) with undo on the
card, Add your photo, note (new `PersonalItemState.note`, whitelisted in
the backup parser so notes survive restore). Nothing else on that screen.

- KILLED: MatcherPanel from Collections (moved to Settings as "Card
  suggestions" — quiet section, no % sure, no "Proposed by…", no source
  links; conflict as one plain sentence), CompletionPanel (19-category
  dashboard + reconciliation inputs + Recorded/Reconciled/Estimated),
  RecordList (undo lives on the card), Progress-by-layer rows, List/Album
  switch, fix-log list, ALL footnotes/confidence/citation lines on cards
  and places (incl. "Card photo:" captions — attribution lives in the
  data file), "Unmapped — reason" / "size disputed" lines, the Album
  licence intro, "Still to find:" name lists.
- KEPT: scraped picture, plain-text location, Show on map, Mark found,
  set completion counts, per-set drive mode (map side, untouched), backup
  (Settings, untouched), Add from screenshot (one button in the header),
  SavedPlaces + AddToMap collapsed at the bottom under "Your places".
- Sale UI removed from the card (not in the edit list); `recordSale` /
  `undoSale` stay in the log API.
- "Not here" rules unchanged (community candidate pins only, host pins
  rejected, found cards can't be reported, second tap is a no-op).

## D1 diagnosis (the declutter lane's handoff — RESOLVED, harness artifact)

- Claim: after tapping the sheet's "Mark Amber as collected" checkbox,
  `isChecked()` reads false 1.2s later while Delights reads 1/18 found.
- Diagnosis (`scripts/diag-d1-checkbox.mjs`, two runs): the checkbox DOES
  tick — at +4.4s and +5.5s after the click — and a freshly re-opened
  sheet shows it checked. State and DOM agree; nothing is mis-wired.
  The write path (`recordCompletion` → full GameDatabase rebuild ×2–3)
  takes ~4.5s under sandbox load (load avg 7–8, three lanes running).
- Fix is in the PROBE, not the app: `check-v033-import-demo.mjs` D1 now
  polls for the tick (`waitForFunction`, 15s) instead of a fixed 1200ms
  sleep. Same assertion, no weakening. The import-demo script was also
  rewritten to the one flow (Journal selectors were dead on this build).
- UX flag (out of scope for this lane): ~5s from tap to tick is slow.
  The write path rebuilds the whole db per tap; a later lane could make
  the sheet/row checkbox optimistic. On a real phone with a warm cache
  it will be faster than the loaded sandbox.

## Probe fixes in this lane (all harness, no weakening)

- `check-v0340-collections.mjs`: nav regexes case-insensitive (innerText
  returns CSS-uppercased "MAP | COLLECTIONS | ASK"); step 8 reads the
  `.matcher-panel`'s own text (bodyText slices to 6000 chars and Settings
  renders below the fold); "Card suggestions" match case-insensitive for
  the same uppercasing; the flip step polls for the back image decoding
  (a fixed 700ms wait caught an empty frame under load).
- Detail hero image: `loading="lazy"` → `loading="eager"`
  (`Collections.tsx`). The hero frame photographed empty twice (front
  after reload, back after the flip) while the bytes were fine (both
  files 200, back 212px natural). Row thumbnails stay lazy. Verified by
  `scripts/diag-flip-back.mjs` (BACK PAINTS) and the re-run shots
  v0340-05 / v0340-06.
- Hero box measured, not eyeballed (`scripts/diag-hero-box.mjs`): the
  detail face is 260×364 (5:7, contain) — the card is NOT cropped.

## Known warts (named honestly, not fixed)

- Candidate-pin rows (e.g. Amber) repeat the card name as the place line
  ("Amber (standard) — Delights Dancers") because the fbrito pin has no
  host building — the pin's own title is the only published place text.
  Host-pinned cards read as a real address ("Starlet Motel, Historic
  Route 628, Kelly County"). Fixing it would mean inventing a place
  name, which is forbidden.
- "COLLECTIONS" reads twice at the top (sidebar title + view heading) —
  pre-existing chrome, same as the old Journal.
- The set list scrolls under the sticky COLLECTIONS header (a row can sit
  half-clipped at the header edge mid-scroll) — normal sticky behaviour.

## Gate

- tsc clean, full-repo lint 0 errors / 4 pre-existing warnings (untouched
  scripts only).
- Vitest 1604/1604 over 142 files, one clean run (2026-11-30, 475s).
- Production build 3 (current): `index-B2zhTKEf.js`, SW cache
  `atlas-b40404d5-4102a227e267`, offline core 42. (Build 2 was
  `index-CkSOZV6D.js` / `atlas-b40404d5-6e261f014078`.)
- `check-v0340-collections.mjs`: ALL PASS 30/30 on build 2 (fresh
  profile), re-run after the eager-image fix; re-run on build 3 in the
  final batch.
- Full v0.33 regression: `hidden_files/v0340-collections/tools/run-regression.mjs`
  (pile dropped — declutter lane owns it; collections probes added).
  Log: `hidden_files/v0340-collections/regression.log`.
  Results on build 3 so far: icons 29/29, lane-a 14/14, lane-b 21/22
  (Hamlet-only, expected), lane-c 31/31 (solo re-run after a load crash),
  lane-d-text PASS, ask-chat ALL PASS, ask-qa ALL PASS, ask-cards ALL
  PASS, banner 8/8, regions 41/41, demo-c 16/16 (after wiping the
  demo-c profiles — the ship lane's run had contaminated the shared
  profile with 2 gang-op records; the acceptance workflow itself is
  green), small PASS, killswitch 3/3, labels 65/65 (re-run after the
  4348 server was killed mid-run), v0333 37/37. lane-d-demo best 14/15
  — the (d1) crash was the stranded-detail nav gap (fixed: re-tap
  resets to the list) plus the already-open set toggle (fixed:
  openEmma helpers guard on row visibility); needs one clean 23/23 run.
- Batch-1 failures that were LOAD, not the app (re-run green or
  explained): lane-a EADDRINUSE 4345 (ship lane held it), lane-b/c
  EADDRINUSE 4346 (same), lane-c enterDrive timeout + lane-d-demo
  "Target crashed" renderer crashes while the v0.33.8 ship lane ran its
  own gate concurrently (its runner binds the same 4345/4346/4348 ports
  and shares the lane-d OUT dir). Re-run each once on a quieter machine
  before treating it as real.
- Screenshots (390px DPR 2, looked at):
  `hidden_files/v032-demos/shots/v0340-01-home.png` … `v0340-10-vicki-back-recheck.png`.
