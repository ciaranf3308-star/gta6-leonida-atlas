# Other-collectibles art — coverage + provenance (v0.34.0 lane, v0.34.1 crop, v0.34.3 watches, v0.34.4 model matches)

## v0.34.4 watches (this lane)

Four more Loot Map watch pins get pictures by sharing a shot of
their exact model — the owner's scope change of 2026-12-01 ~18:07
("all images for all collectables and all vehicles, I'm not asking
again") loosened the v0.34.3 no-sharing rule. **31 of the 36 now
carry a bundled picture; 5 stay empty** (002, 011, 012, 020, 025 —
no published picture anywhere). No new files were downloaded: the
4 pins reuse two files already bundled for v0.34.3, so the distinct
files stay 46 (4,060,911 bytes) while the manifest now holds 48
records (record-counted total 4,423,255 bytes — the same two files
counted once per pin that shows them).

**The new rule.** A shared image is allowed ONLY as a model match:
every record sharing an imageUrl carries how `model-pickup` and a
note starting "Model match, not the pin" — and the shared group has
exactly one placement record. Both the static check
(`scripts/check-other-collectibles-art.mjs`) and the unit test
(`tests/unit/other-collectibles-art.test.ts`, "an image is shared
across pins ONLY as a noted model match") enforce it, and the
static check was negative-tested live: flipping a shared record's
`how` to `pickup`, and stripping a shared record's model-match
note, each fail the check. The takedown script
(`scripts/remove-other-collectibles-art.mjs`) no longer deletes a
file another resolved record still points at.

| Pin | Model | Shared shot | What the note says |
| --- | --- | --- | --- |
| 007 Key Lento | B&G Ark Royal Quantum | 023's #2 (Watson Bay Safehouse) | Same model, different house; no Key Lento VR-gamer pickup published. 007 and 014 are indistinguishable on model — both plain-Quantum VR Gamer house safes, so both show this shot |
| 014 Capri | B&G Ark Royal Quantum | 023's #2 | Same model fbrito names for the pin; fbrito's own screenshot shows the safe scene but no readable model text. Indistinguishable from 007 on model |
| 015 Belpoint | B&G Ark Royal Ashore | 036's #8 (Ashore, Lucia), sunken yacht safe | Same model, different safe, same district (pins ~1u apart). The pin's own character is unknown — the (Lucia) is the shot's, not the pin's; the other plain-Ashore shot (#9, Jason) is the Southside Trap House |
| gtatown safe, Capri | Quantum (inferred) | 023's #2 | Same model — but the model itself is only inferred, via the VR Gamer random-event co-location with 014 (positions differ ~211u); no pickup picture of this safe's watch is published |

Why 023's shot and not 024's for the three Quantum pins: 024's
#24 is the Quantum **Variant**; 007, 014 and the gtatown safe all
carry the plain Quantum (no Variant qualifier anywhere — fbrito
names 014 plain "B&G Ark Royal Quantum"), so the standard Quantum
shot (#2, on-screen "+ B&G Ark Royal Quantum") is the closest
published match. Why 036's shot for 015: of the two plain-Ashore
shots, #8 is in Belpoint (the sunken yacht safe, ~1u from 015's
house safe) while #9 is Jason at the Southside Trap House; the
Belpoint shot is the closest on both model and place.

## v0.34.3 watches

The 36 Loot Map watch pins (`collectible:fbrito-luxury-watch-*` +
`collectible:gtatown-safe-luxury-watch-inside`) now join the 17
guide loot items: 53 non-card collectibles in all. **27 of the 36
carry a bundled picture** — all from PowerPyx's
all-luxury-watches-locations guide, all full-size 1920×1080
originals (guide text shows 300×169 thumbnails; the full file is
the same URL minus `-300x169`, verified 200 for every bundled
number), no crop, no recolour, per the lane brief. 2,269,029 bytes
for the 27; the lane total is now 4,060,911 bytes over 44 files.

**Match standard.** A shot showing the pin's exact model —
confirmed by the on-screen "+ <model>" text and/or the guide's
section heading — is a picture of that watch, even when the
guide's placement differs from the pin's placement; the manifest
note says so on each of the 3 model matches (003, 034, 035).
Placement matches are preferred where identifiable: 24 of the 27
are the pin's own placement (several confirmed against fbrito's
own 320×180 screenshots of the same scene — 023, 027, 031 — and
against the guide's zoomed map panels). **No two pins share one
image** (the lane's own test pins this): a model whose only
published shot already sits on another pin stays unmapped on this
one — that is why 007, 014, 015 and the gtatown safe watch are
empty even though their models have pictures elsewhere. One shot
per pin, one file per pin. *(Superseded in v0.34.4 by the owner's
scope change — see the v0.34.4 section above: sharing is now
allowed as a noted model match, and those 4 pins have pictures.)*

**What was checked for the 9 empty pins** (each searched, not
assumed): PowerPyx luxury-watches guide (all 29 entries, all 114
thumbnails viewed, all 29 pickup shots viewed full-size),
fbrito's own screenshots + descriptions, leonidakit styles page,
gtavibes, showgamer, vicepulse, gamesfuze, GTABase 36 locations,
afleurdenet Capri list, GTA6Info wiki, gtatown safe page, and
image search ("GTA 6 Ashure Chrono watch" — only merch/product
photos and promo art, no in-game pickup shot).

| Pin | Model | PowerPyx # | Match | What the picture shows |
| --- | --- | ---: | :---: | --- |
| 001 Catalan Key | Novak Laurent Argonaut | #13 | placement | Balcony pickup after jumping in from the roof; on-screen "+ Novak Laurent Argonaut" |
| 003 Waning Sands | B&G Ark Royal Ashore | #9 | model | Southside Trap House kitchen pickup (Jason) — same model, different house; no Waning Sands pickup is published |
| 004 Tallaloko | Crowex Ambassador "Sprunk" | #29 | placement | Forest Fern Cabin pickup |
| 005 Balsero | Crowex Octane "Midas" | #18 | placement* | Carrier Warehouse pickup — placed by elimination (only Midas placement; only Balsero pin left after 019) |
| 007 Key Lento | B&G Ark Royal Quantum | #2 | model | Watson Bay Safehouse pickup (023's shot) — same model, different house; no Key Lento VR-gamer pickup published; indistinguishable from 014 on model |
| 008 Crosstown | Crowex Ambassador "Breakfast" | #20 | placement | Marbelle safe pickup |
| 009 Capri | Novak Laurent Argonaut | #5 | placement | Capri master-bedroom pickup |
| 010 Rialto Islands | Crowex Octane "Kaleidoscope" | #23 | placement | Casanova Island red-chair pickup |
| 013 Rialto Islands | Crowex Ambassador (Variant) | #21 | placement* | Vice-Dale pickup — placed by elimination among the four Ambassador shots |
| 014 Capri | B&G Ark Royal Quantum | #2 | model | Watson Bay Safehouse pickup (023's shot) — same model fbrito names for the pin; fbrito's own screenshot shows the safe scene but no readable model text; indistinguishable from 007 on model |
| 015 Belpoint | B&G Ark Royal Ashore | #8 | model | Sunken yacht safe pickup (036's shot) — same model, different safe, same district; the pin's own character is unknown, the (Lucia) is the shot's |
| 016 Capri | B&G Royal Ashore | #6 | placement | Capri upstairs bedroom, bedside table |
| 017 Ocean Beach South | Crowex Submerge "Ratface" | #25 | placement | Penthouse pickup |
| 018 Little Cuba | Novak Laurent Argonaut (Variant) | #19 | placement* | Safe in the cabinet of the triangular house (gamesfuze's two-watch house; this is the safe one) |
| 019 Balsero | B&G Ark Royal Ashore (Variant) | #16 | placement* | Saber Shipping industrial rail-lot pickup |
| 021 Watson Bay Airport | Crowex Octane "Elite" | #3 | placement | Palmer Fishing Warehouse pickup |
| 022 Port Vice City | Crowex Submerge | #17 | placement* | Domestobot storage room, "△ WATCH" prompt on the shelf; GTABase titles this pin "Crowex Submerge (Domestobot)" |
| 023 Watson Bay | B&G Ark Royal Quantum | #2 | placement | Watson Bay Safehouse pickup; fbrito's own screenshot shows the same scene (monitors) |
| 024 Leaf Links | B&G Ark Royal Quantum (Variant) | #24 | placement* | Leaf Links garage pickup — placed by elimination among the two Quantum shots |
| 027 Capri | Crowex Ambassador | #7 | placement | Capri TV-stand pickup; fbrito's own screenshot shows the same scene |
| 028 Ambrosia | B&G Ark Royal Ashore (Variant) | #27 | placement* | Ambrosia pickup — discrepancy: fbrito says "safe", the shot shows a dresser pickup |
| 029 Little Cuba | Crowex Ambassador | #14 | placement | Casa Guardia pickup |
| 030 Ocean Beach East | B&G Ark Royal Ashore (Silver) | #26 | placement | Follow-the-dog beach pickup |
| 031 Vice City Intl Airport | B&G Ark Royal Ashore (Black Ceramic) | #11 | placement | Airport lost+found pickup; fbrito's own screenshot is a wardrobe close-up of the same watch |
| 032 Southside | Novak Laurent Argonaut (Jason) | #10 | placement | Jason's house, Kamar Devon — genuinely blurry, but on-screen "+ Novak Laurent Argonaut" and "Luxury Watches 11/34" confirm it; bundled as-is |
| 033 Vice City Intl Airport | Crowex Octane "Plutus" | #12 | placement | Purple-house pickup |
| 034 Ocean Beach South | Novak Laurent Haute Grandeur | #15 | model | Nightstand-safe pickup — same model, different spot; the pin is the rooftop-terrace couch (fbrito's own screenshot shows the terrace with fire pit and the same on-screen model text, proving a different placement) |
| 035 Capri | B&G Royal Ashore Chrono | #4 | model | Ravella Dr bedroom-table pickup — same model, different spot; the pin is the wall safe between bedrooms |
| 036 Belpoint | B&G Ark Royal Ashore (Lucia) | #8 | placement | Sunken yacht safe pickup, wall safe + cash, on-screen "+ B&G Ark Royal Ashore" |
| 038 Key Lento | Novak Laurent Alcazar | #1 | placement | Party-house pickup |
| gtatown safe, Capri | B&G Ark Royal Quantum (inferred) | #2 | model | Watson Bay Safehouse pickup (023's shot) — same model, but the model is only inferred via the VR Gamer co-location with 014; no pickup picture of this safe's watch is published |

\* "placement*" = placed by elimination among the guide's shots for
that model, not by a direct scene match — the manifest note records
the elimination on each.

**Unchosen PowerPyx shots** (viewed, not bundled): #22 (B&G Ark
Royal Ashore Chrono Variant — its placement is not a pin, and 035
already has the Chrono shot #4) and #28 (Crowex Octane "Orca" —
no pin is an Orca; the Kingpin watch already has its picture).

**Not bundled — too small:** fbrito's own screenshots are 320×180
webp, too small to bundle; they were used only as scene
confirmation (023, 027, 031, 034) and never as the bundled file.

## v0.34.1 crop (earlier lane)

All 17 files were 16:9 (1920×1080 or 1280×720, aspect 1.78) — the
v0.34.0 report's "four" was wrong; the audit for this lane
re-measured every file from disk before touching anything. The
`.album-photo` detail frame is 5:7 (~0.714) and `.album-bundled-img`
is `object-fit: contain` on a dark backdrop, so every 16:9 shot
letterboxed with a dark band below. 9 of the 17 now carry a
presentation crop to the subject bounds (measured from the source
image, 3% margin, never stretched, never recoloured); the other 8
stay whole, because no honest portrait crop of their subject exists
— a bad crop is worse than a letterbox. The uncropped originals are
kept under `hidden_files/other-collectibles-art/staged/` (verified
byte-identical to the bundled files before this lane ran; never
cropped, never deleted). `research.json` still records the staged
originals' bytes + sha256; the manifest and the generated file carry
the cropped files' bytes + sha256.

| File | Before | After | Cropped? | Why / what the crop keeps |
| --- | ---: | ---: | :---: | --- |
| high-rollerz--front.jpg | 1920×1080 | 809×946 | yes | Held-up cover bounds; title, car, "A Slice of Vice", barcode all in. |
| off-the-hook--front.jpg | 1920×1080 | 796×1003 | yes | Held-up cover bounds; cover runs off the frame bottom, so y1 is the frame bottom. |
| remote-strike--front.jpg | 1920×1080 | 638×943 | yes | Held-up book bounds; missile, title, soldier silhouette, author line all in. |
| rx-men--front.jpg | 1920×1080 | 700×1007 | yes | Held-up comic bounds; the cover art continues below the watermark to the frame bottom (verified by a zoomed strip — the first grounding box put the bottom edge at the watermark line and was wrong), so y1 is the frame bottom. |
| starlet-motel-book--front.jpg | 1920×1080 | 677×886 | yes | Held-up book bounds; author, portrait, title, "The Pyramid of Success" band all in. |
| kingpin-watch--front.jpg | 1280×720 | 449×512 | yes | Pickup scene: Lucia at the table + WATCH prompt whole (not the tiny watch itself). The gun case beside the table is cut at the right edge — background clutter, not the subject. |
| meditation-smooth-sand--front.jpg | 1280×720 | 449×483 | yes | Man + red-striped mat + MEDITATE prompt whole. The sandals at the right edge are cut — scenery. |
| meditation-swamp--front.jpg | 1280×720 | 628×670 | yes | Lucia + blue-striped mat + MEDITATE prompt whole, with the mat's candles and bowl at the right edge (the mat ends ~0.05 further right than a downscaled view suggests — verified by a zoomed strip). The boat at the left edge is cut — scenery. |
| meditation-worn-stone--front.jpg | 1280×720 | 589×670 | yes | Lucia + blue-striped mat + MEDITATE prompt whole, with the brass bowl right of the mat (mat's right edge verified by a zoomed strip). Deck planks run out of frame left/right — ground, not a bounded object. |
| meditation-jasons-house--front.jpg | 1280×720 | — | no | Jason and Lucia sit spread across the frame (x 0.09–0.69); no portrait window holds both. |
| meditation-jutting-cliff--front.jpg | 1280×720 | — | no | Jason + MEDITATE prompt + the stone circle span x 0.32–0.73; Jason + prompt alone is aspect 1.11 and cuts the circle, which is the spot. |
| meditation-red-rocks--front.jpg | 1280×720 | — | no | The subject is the frame-wide stone circle (x 0.06–0.93). |
| meditation-seaside--front.jpg | 1280×720 | — | no | Jason (left edge 0.176) + Lucia + prompt (right edge 0.614) need aspect ~0.94 at the guard's edge AND drag in three HUD fragments — a partial minimap at bottom-left, a partial "0.16 mi" label and the compass line at the top. The crop would look worse than the letterbox. |
| meditation-water-wheel--front.jpg | 1920×1080 | — | no | People + prompt fit, but the waterwheel itself (x 0.60–0.86) — the namesake landmark — would be cut out entirely. |
| meditation-waterfall--front.jpg | 1280×720 | — | no | Lucia + prompt fit, but the stone circle (x 0.10–0.70) — the spot — would be cut. |
| mount-kalaga-meditation--front.jpg | 1920×1080 | — | no | Jason + stone circle + peak vista span x 0.35–0.76; Jason alone fits but cuts the circle (the spot) and the vista. |
| wonder-whale-scan--front.jpg | 1920×1080 | — | no | The whale spans x 0.19–0.79; any ≤0.95-aspect window cuts its head or its tail. |

All 9 crops were verified on a contact sheet of all 17 files plus a
full-size look at the four tightest crops (swamp 0.936, smooth-sand
0.930, high-rollerz, kingpin-watch): subject intact, nothing cut
except the scenery noted above. Tool:
`hidden_files/other-collectibles-art/tools/crop-wide.mjs`
(idempotent: skips files already portrait; refuses any crop whose
aspect falls outside 0.4–0.95). The crop is recorded on each
affected record's note in the manifest and the generated file.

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

## Coverage — 48 front / 0 back-only / 5 missing of 53

48 records bundled over 46 distinct files, 4,060,911 distinct
bytes (v0.34.0 shipped 1,352,807 bytes of original JPEGs; v0.34.1
re-encoded the 9 cropped files at quality 92; v0.34.3 added 27
watch originals, 2,269,029 bytes — no upscaling, no downscaling
was needed; v0.34.4 added 4 records reusing 2 existing files, so
no bytes were added). A collected item shows its picture; an item
with nothing stays the honest empty silhouette, and uncollected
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

- **PowerPyx** (`powerpyx.com`, 43 files): Hit Kingpin Bowling
  walkthrough (watch pickup shot), all-meditation-spot-locations
  (10 in-world spot shots — the character at the mat with the
  MEDITATE prompt visible, never the map shots), all-magazines-books-
  comics-locations (5 held-up reading shots with the cover/title
  legible), all-luxury-watches-locations (27 pickup shots — 24 the
  pin's own placement, 3 model matches; v0.34.4 shares two of those
  shots onto 4 more pins as noted model matches, for 31 pins with
  pictures; see the v0.34.3 and v0.34.4 tables above). The guide text only exposes 300×169 thumbnails, but the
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

5 of 53. All 5 are Loot Map watch pins with no published picture
anywhere checked (sources listed under "v0.34.3 watches" above).
They stay the honest empty silhouette — "No published picture for
this watch yet" — and the empty-state copy never calls them cards.

| Pin | Why no picture |
| --- | --- |
| 002 Capri | 2nd-floor bedroom, right side table — model unidentified in every source checked; afleurdenet calls it "Unnamed watch" |
| 011 Key Lento | Apartment bedroom — model unidentified; showgamer's Dolphin Dr Quantum claim is single-source and conflicts with leonidakit's Watson Bay Safehouse placement |
| 012 Rialto Islands | Ashure Chrono — the model is verified real (vicecityhustle "VERIFIED", game-checklists, wikigtavi, poe2db) but no published pickup picture of it exists anywhere checked; image search returns only merch/product photos and promo art |
| 020 Little Cuba | Novak cart-room watch in the triangular house (gamesfuze's two-watch house) — "Novak" only, model unnamed anywhere; the safe watch in the same house is pin 018 |
| 025 Rockridge | Safe, two-men room — model unidentified in every source checked |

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
  No stretch, no recolour, no "clean up". 9 of the 17 v0.34.0 files
  carry a presentation crop to the subject bounds (v0.34.1, per-file
  table in the v0.34.1 section) so they fill the 5:7 album face
  instead of letterboxing; the other 8 are shown whole
  (`object-fit: contain`), never cropped to a window that would
  misrepresent the shot — the Kingpin watch shot is bundled as-is
  even though the watch is small in frame; the manifest note says
  so. The crop is recorded on each affected record's note, and the
  bytes/sha256 in the manifest are the cropped files'. The 27
  v0.34.3 watch files are whole 16:9 originals with no crop at all
  (lane brief: original files, no crop/recolour) — they letterbox
  in the 5:7 face by design, like the 8 uncropped v0.34.0 files; a
  bad crop is worse than a letterbox.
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
  hardcodes TOTAL_SLOTS=480, and mixing these 53 non-cards in would
  corrupt the card counts.
- `scripts/remove-other-collectibles-art.mjs` — takedown (--ids /
  --all --yes).
- `scripts/check-other-collectibles-art.mjs` — static check: manifest
  ↔ generated file ↔ files on disk (bytes + sha256), 48/53 (5
  picture-less watch pins expected missing), plus the sharing rule:
  a shared imageUrl needs exactly one placement record and noted
  model-match records.
- `hidden_files/other-collectibles-art/research.json` — the per-item
  research (source site/page/image URL, bytes, sha256, confirmation
  note).
- `hidden_files/other-collectibles-art/RESEARCH.md` — the research
  write-up (what each picture shows, the PowerPyx full-size note,
  the Push Square URL recovery, the unchosen candidates).
- `hidden_files/other-collectibles-art/staged/` — the 17 staged
  finals as downloaded (not committed — the bundled copies under
  `public/assets/other-collectibles/` are the shipped artifacts, and
  the manifest records their bytes + sha256). The 27 watch originals
  are not duplicated here: the bundled files ARE the full-size
  originals (no crop), and the pre-staging downloads live in the
  lane's /tmp/watches/full/ set with the contact sheets and the
  fbrito confirmation screenshots.
- `hidden_files/other-collectibles-art/COVERAGE.md` — this file.
- `hidden_files/other-collectibles-art/tools/crop-wide.mjs` — the
  v0.34.1 crop tool (subject bounds measured from the source images,
  3% margin, 0.4–0.95 aspect guard, idempotent). Adapted from the
  card lane's `hidden_files/v0337-cardart/tools/crop-wide.mjs`,
  which it does not modify.
