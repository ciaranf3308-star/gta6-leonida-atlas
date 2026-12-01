# Other-collectibles art — coverage + provenance (v0.34.0 lane)

## Override (standing, do not re-litigate)

The pictures are Rockstar-owned gameplay screenshots. No source
publishes them under a usable licence, so the album previously shipped
honest empty slots for these items until a licence conversation landed
(open decision A9). On 2026-11-30 11:31 GMT the user overrode that for
this personal app — "Yes, scrape and bundle them anyway" — on the same
basis as his 2026-11-28 data-import override ("IF HE COMPLAINS!! IM
USING THIS AS A PERSONAL APP FROM MY BEDROOM"). The override covers
BUNDLING the images. It does NOT cover presenting them as licensed or
verified, and it does NOT cover inventing art. Every record in
`src/data/other-collectibles-art.generated.ts` carries the plain
license line "Rockstar-owned gameplay screenshot, bundled in this
personal app under the owner override; not licensed, not verified",
plus its source site, source page URL and the image's own URL.
Takedown is `scripts/remove-other-collectibles-art.mjs` (--ids or
--all --yes).

## Coverage — 17 front / 0 back-only / 0 missing of 17

17 files bundled, 1,352,807 bytes total (original JPEGs, no
conversion, no crop, no recolour — the total is well under ~5 MB, so
no downscaling was needed). A collected item shows its picture; an
item with nothing stays the honest empty silhouette, and uncollected
items never show art, even when the item has it.

| Item | Kind | Source | What the picture shows |
| --- | --- | --- | --- |
| Kingpin luxury watch | watch | PowerPyx, Hit Kingpin Bowling walkthrough | Lucia at the small table in the bowling alley's south-east room, WATCH pickup prompt on the item. The watch itself is small in frame — this is a pickup shot, not a close-up of the face; the guide's other shot for this valuable is only a map. This is the best published shot; bundled as-is. |
| Jason's House meditation | meditation | PowerPyx, meditation-spots guide | Jason and Lucia meditating cross-legged on the balcony deck ("Focus on breathing") |
| Smooth Sand meditation | meditation | PowerPyx, meditation-spots guide | Character at the mat on the sandbar off Capri's west coast |
| Swamp meditation | meditation | PowerPyx, meditation-spots guide | Lucia on the wooden dock in Buckskin Swamp |
| Worn Stone meditation | meditation | PowerPyx, meditation-spots guide | Lucia on the deck by the Emerald River at Camp Moonflower |
| Red Rocks meditation | meditation | PowerPyx, meditation-spots guide | Lucia at the stone circle with candles in Manifest Canyon |
| Water Wheel meditation | meditation | PowerPyx, meditation-spots guide | Jason and Lucia at the ruined paper-mill waterwheel in south Moreau |
| Jutting Cliff meditation | meditation | PowerPyx, meditation-spots guide | Jason on the cliff edge above the mine in Mount Kalaga National Park |
| Waterfall meditation | meditation | PowerPyx, meditation-spots guide | Lucia at the stone circle on the river rock NW of Tallaloko — the waterfall itself is out of frame |
| Seaside meditation | meditation | PowerPyx, meditation-spots guide | Jason and Lucia on the rocky outcrop east of Waning Sands |
| Ascent Mountain meditation | meditation | PowerPyx, meditation-spots guide | Jason at the stone circle on the Mount Kalaga peak (in-game label: "Ascent Meditation") |
| High Rollerz, issue 37 | magazine | PowerPyx, magazines/books/comics guide | Held-up magazine, "A Slice of Vice" cover, Tequesta Retreat gazebo |
| Off the Hook | magazine | PowerPyx, magazines/books/comics guide | Held-up magazine, issue 54, "Reel Talk" cover, 247 – Key Lento |
| Remote Strike | magazine | PowerPyx, magazines/books/comics guide | Held-up book, "A Modern Military Memoir" by Alex Z. Jeske, yellow cover, Southwind dock |
| RX Men | magazine | PowerPyx, magazines/books/comics guide | Held-up comic, ED Comics issue 13 "Paging Dr. Placebo!", 247 – Key Lento |
| Help Me Help You Help Me | magazine | PowerPyx, magazines/books/comics guide | Held-up book, "The Pyramid of Success" by Cecilia Richardson, Belville house |
| Wonder Whale sculpture scan | waink-scan | Push Square, Key Lento guide | The giant illuminated Wonder Whale sculpture at night outside the Sand Crab Cafe, with the "THE WONDER WHALE" location label |

## Sources

- **PowerPyx** (`powerpyx.com`, 16 files): Hit Kingpin Bowling
  walkthrough (watch pickup shot), all-meditation-spot-locations
  (10 in-world spot shots — the character at the mat with the
  MEDITATE prompt visible, never the map shots), all-magazines-books-
  comics-locations (5 held-up reading shots with the cover/title
  legible). The guide text only exposes 300×169 thumbnails, but the
  full 1920×1080 files exist at the same URL minus the `-300x169`
  suffix; all staged PowerPyx files are the full-size originals.
  The guide's file numbering is shuffled (water wheel = spot-7,
  jutting cliff = spot-5, waterfall = spot-6); the mapping is by the
  guide's section order, verified visually. The guide reuses one
  magazine-rack photo (location-85) for both RX Men and Off the Hook;
  the bundled files are each item's own held-up close-up
  (location-86 and location-88), not the shared rack shot.
- **Push Square** (`pushsquare.com`, 1 file): Key Lento collectibles
  guide (Wonder Whale sculpture at night). The guide's second shot
  for the scan is only a map. The image URL was recovered from the
  guide's page HTML (`surfside-dr-collectibles-4.large.jpg`).

Full per-item provenance (source site, source page, image URL, bytes,
sha256, confirmation note) lives in `research.json` next to this file.

## Zero-coverage list

Empty. All 17 non-card collectibles have a published picture: 17 of
17. There is no zero-coverage item in this lane.

## Presentation rules (enforced in code)

- Uncollected: name + silhouette only, never art — `albumArtwork`
  returns the silhouette before it looks at any art. A collected
  item's row thumb shows its picture; an uncollected row keeps its
  kind glyph.
- Player's own photo beats bundled art; bundled beats the empty slot.
- The empty slot never says "card" for a non-card item —
  `emptyArtworkCopy` / `kindNoun` in
  `src/features/collections/collections.ts` give the item its own
  word ("No published picture for this watch yet", "...meditation
  spot...", "...magazine...", "...scan..."), and the detail alt text,
  the "open" label and the "No spot published" line use the same word.
- Photos are shown as-is (gameplay shots: hand, background, prompts).
  No crop, no stretch, no recolour, no "clean up" — the shots are
  shown whole (`object-fit: contain`), never cropped to a window that
  would misrepresent the shot. The watch shot is bundled as-is even
  though the watch is small in frame; the manifest note says so.
- The art is lazy-loaded per album view and is NOT in the
  service-worker offline core (see `scripts/finalize-build.mjs` —
  the core list is explicit and other-collectibles art is not in it).

## Files

- `src/data/other-collectibles-art.generated.ts` — per-file
  provenance + per-item art map + coverage. Rebuild:
  `node scripts/build-other-collectibles-art.mjs`.
- `scripts/other-collectibles-art-manifest.json` — the manifest
  (resolved / removed). The takedown moves records here, then
  rebuilds.
- `scripts/build-other-collectibles-art.mjs` — manifest → generated
  file. Separate from the card builder on purpose: the card builder
  hardcodes TOTAL_SLOTS=480, and mixing these 17 non-cards in would
  corrupt the card counts.
- `scripts/remove-other-collectibles-art.mjs` — takedown (--ids /
  --all --yes).
- `scripts/check-other-collectibles-art.mjs` — static check: manifest
  ↔ generated file ↔ files on disk (bytes + sha256), 17/17.
- `hidden_files/other-collectibles-art/research.json` — the per-item
  research (source site/page/image URL, bytes, sha256, confirmation
  note).
- `hidden_files/other-collectibles-art/RESEARCH.md` — the research
  write-up (what each picture shows, the PowerPyx full-size note,
  the Push Square URL recovery, the unchosen candidates).
- `hidden_files/other-collectibles-art/staged/` — the 17 staged
  finals as downloaded (not committed — the bundled copies under
  `public/assets/other-collectibles/` are the shipped artifacts, and
  the manifest records their bytes + sha256).
- `hidden_files/other-collectibles-art/COVERAGE.md` — this file.
