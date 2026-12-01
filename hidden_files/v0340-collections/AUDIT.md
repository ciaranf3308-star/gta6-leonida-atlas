# v0.34.0 Collections rebuild — AUDIT (2026-11-30, base v0.33.7 e212df10f)

User (16:16 GMT): the Progress page "and all" is confusing; "What's the fucking huge
confirmation block doing there with ai footnotes everywhere. If an app needs footnotes.
It's user experience is bad. I went in there thinking I'd be able to go through and see
the cards edit and holy moly it's a mess of redundant features and screens."
What he wants: "I just want collections, where they are in the map. The picture we
scraped and data online about their location in plain text so it helps me locate."

## A. The huge confirmation block — TWO of them, both real

1. **MatcherPanel ("Match the unplaced cards") — Collections tab, ABOVE the cards.**
   `src/app/Sidebar.tsx` CollectionsPanel renders, in order: SavedPlaces →
   MatcherPanel → List/Album switch + Add from screenshot → Journal/Album → AddToMap.
   The matcher is a full section before you ever see a card: header
   "N matched · M waiting for review · K still unmatched", Start matching / Pause /
   Resume / Cancel buttons, job status line, no-key notice, pending-jot notice, and a
   review list where EVERY row carries: name, host + area check, direction quote,
   "Source:" link, "Proposed by the AI · NN% sure · reasoning", conflict note, and
   FOUR buttons (Confirm / Not this one / Skip / Mark it yourself). With 83+
   unmapped slots this is a wall of confirmation work sitting on top of the
   collections he came to browse. This is the confirmation block.

2. **CompletionPanel ("100% completion") — Progress tab, open by default.**
   `src/features/completion/CompletionPanel.tsx`: 3 totals rows (Recorded / Reconciled /
   Estimated, each with a "from your finds / from your in-game stats" sub-line),
   overall bar, "N of 19 categories done", 19 category rows EACH with a progress bar
   + basis note + a NUMBER INPUT (reconciliation — type your in-game count per
   category), "Progress by set" with 18 more set rows, footer footnote
   "Targets: gta6-leonida-map-data (gta6maps.io), CC BY 4.0, updated 2026-11-23".
   That is the huge block ON the Progress page itself — a wall of numbers, bars and
   inputs. Stacked under it: RecordList ("Recent activity" — every log record with
   Undo) and ProgressPanel's "Progress by layer" rows. Three dashboards stacked.

## B. Footnote / confidence / citation inventory (Collections + Progress surfaces)

- MatcherPanel: "Proposed by the AI · NN% sure · reasoning", "Source: <link>",
  "Conflict: ...", "N matched · M waiting for review · K still unmatched".
- FindCardButton (inside Journal rows): "Found a lead (NN% sure): …", "Sources: …",
  "Matched to X — in the matcher review list in Collections. Confirm it there…",
  cost-copy footnote.
- CompletionPanel: "from your finds / from your in-game stats", "· in-game N —
  superseded, not counted", "size disputed" notes, "Gap: our data lists N meditation
  spots, the checklist requires M — K spots unaccounted for", footer Targets/CC BY
  footnote.
- Journal rows: "Unmapped — {reason}", set summaries "· size disputed N vs M",
  "Also in the game files (N) — not checklist slots, never counted", fix-log rows
  with source links + "Open — pin dropped, research queued" / "Resolved — re-pinned".
- Album: long intro paragraph (licence explainer about Rockstar-owned screenshots),
  per-card "Card photo: <source>" caption link ON the card face, "No published
  picture for this card yet" + "Add your own photo of the card instead",
  "Unmapped — {reason}", "· size disputed", "Still to find: A, B, C, and N more".
- RecordList: "Recent activity" — every record with verb + target + date + Undo.
- ProgressPanel: "Turn a layer on, then use 'Only places I haven't found'…" hint +
  per-layer "N of M found · K explored · P%".
- ScreenshotMatchPanel: "% sure" on match candidates (check during rebuild).

Provenance stays in the DATA MODEL (source + evidence per record). It just never
renders as a footnote on a card again. Rule: if an app needs footnotes, its UX is bad.

## C. Redundant screens — same card/place data, 8 surfaces

| Surface | File | What it shows | Unique value |
|---|---|---|---|
| Journal (List view) | completion/Journal.tsx (622 lines) | sets → rows: checkbox, found date/host, "Show where to look" (reveals areaLead/spotDescription), Show on map, Find this card, fix log | only plain list with per-row location help |
| Album (Album view) | album/Album.tsx (542 lines) | same sets/items: checkbox, picture/silhouette, flip, sale price, "Found at:" on back, Show on map (found only), Add your photo | only picture view |
| CompletionPanel | completion/CompletionPanel.tsx | per-set bars (same sets AGAIN) + 19 category rows + reconciliation inputs | only overall % |
| RecordList | completion/RecordList.tsx | recent activity log (same records the checkbox writes) | only per-record undo |
| Progress by layer | completion/ProgressPanel.tsx (78 lines) | per-layer rows, same found counts by layer | "chase the last ones" (map/filter job) |
| SavedPlaces | library/SavedPlaces.tsx | favorites / my markers / user collections (PLACE data, not cards) | user places |
| AddToMapSection | app/Sidebar.tsx | add-a-place form | place creation |
| PlaceDetails | library/PlaceDetails.tsx (1,688 lines) | place sheet with AI research + footnotes | map sheet (out of scope) |
| ScreenshotMatchPanel | album/ScreenshotMatchPanel.tsx (500 lines) | add-from-screenshot flow | photo attach |

Plus: MatcherPanel (confirmation block, §A1) and FindCardButton (per-row web search).

## D. Rebuild decision (one Collections flow)

- Bottom nav: Map / Collections / Ask. **Progress tab goes away.** `goToTab` narrows,
  BottomNav drops 'progress', Sidebar renders Collections only; a stored navTab of
  'progress' falls back to 'collections'.
- Collections = ONE view (no List/Album switch — the album IS the view, the picture
  is the point). Sets → cards → card detail.
  - Set row: name + "N of M" + thin bar. Tap → its cards.
  - Card row: picture thumb (silhouette if uncollected), name, tier, location in
    PLAIN TEXT always visible (host name / area lead / spot description — no
    "Show where to look" tap; opening a card IS the request, per the user's
    16:16 words; map layers still off by default). Mark found toggle + Show on map.
  - Card detail (the edit screen): big picture, name/set/tier, location plain text,
    Show on map, Mark found, Not here (if pinned), Add your photo, Add a note,
    Find this card (quiet result, plain text). NOTHING else on that screen.
- KILL: MatcherPanel from Collections (moves to Settings as "Card suggestions" —
  Start matching + review list, quiet badge count in Settings only); CompletionPanel
  (19-category dashboard + reconciliation inputs + Recorded/Reconciled/Estimated);
  RecordList (undo lives on the card — uncheck); "Progress by layer" rows (layer
  progress is the filters drawer's job); List/Album switch; fix-log list (the undo
  for a report lives ON the card it concerns: an open report shows "Pin reported —
  tap to undo" in that card's detail); ALL footnotes/confidence/citation lines on
  cards and places (§B — including "Card photo:" captions: the picture stands alone;
  attribution lives in the data file, not on the card); "Unmapped — reason" and
  "size disputed" lines (an unmapped card simply shows its location text or
  "No spot published for this card yet" — no reason essay); the Album intro
  licence paragraph; "Still to find:" name lists (the count is enough).
- KEEP: scraped picture, plain-text location, Show on map, Mark found, Not here,
  set completion counts, per-set drive mode (map side, untouched), backup (Settings,
  untouched), Add from screenshot (one button in the Collections header — photo
  attach is used), SavedPlaces + AddToMap collapsed at the BOTTOM under "Your
  places" (place data, not cards — out of the way, not in the card flow).
- Sale UI: removed from the card (not in the user's edit list). recordSale/undoSale
  stay in the log API (tested functions); no UI calls them.
- "Not here" stays: one tap on the card, pin drops, research queued — quietly, no
  log surface in Collections.
- DON'T TOUCH: Map, Ask, filter pills/drawer (parallel filters lane), pin rendering
  and clustering (parallel declutter lane). App.tsx diff minimal and clearly scoped;
  overlap with the filters lane in App.tsx is expected — ship lanes reconcile.
- Tests/probes to rewrite to the new intended behaviour (same coverage, new UI):
  step6-collections-progress, lane-d-progress, lane-d-fix-log, lane-d-gap-reasons,
  lane-c-set-drive, journal-counts, album, atlas-redesign, step5-nav-location-card,
  demo-c, demo-d, demo-small, demo-f-album, check-v033-lane-c, check-v0337-cardart,
  probe-journal-header. Nothing weakened: counts, drive mode, mark found, persistence,
  card art all still asserted.
