# Card art — coverage + provenance (v0.33.7 lane)

## Override (standing, do not re-litigate)

The card pictures are Rockstar-owned gameplay screenshots. No source
publishes them under a usable licence, so the album previously shipped
honest empty slots until a Panini/Rockstar licence conversation landed
(open decision A9). On 2026-11-30 11:31 GMT the user overrode that for
this personal app — "Yes, scrape and bundle them anyway" — on the same
basis as his 2026-11-28 data-import override ("IF HE COMPLAINS!! IM
USING THIS AS A PERSONAL APP FROM MY BEDROOM"). The override covers
BUNDLING the images. It does NOT cover presenting them as licensed or
verified, and it does NOT cover inventing art. Every record in
`src/data/card-art.generated.ts` carries the plain license line
"Rockstar-owned gameplay screenshot, bundled in this personal app
under the owner override; not licensed, not verified", plus its source
site, source page URL and the image's own URL. Takedown is
`scripts/remove-card-art.mjs` (--ids or --all --yes).

## Coverage — 254 front / 26 back-only / 200 missing of 480

285 files bundled. A slot with a front face shows it once collected;
a back-only slot shows the back labelled "Back of card"; a slot with
nothing stays the honest empty silhouette (uncollected cards never
show art, even when the slot has it).

> Amendment (cards-17-faces lane, 2026-12-01): this table is the live
> per-set coverage — it was 238/26/216 at v0.33.7 and moved to 254/26/200
> here (+16 fronts: Flamingos +5, ANTH +1, Right Wing +4, Ratface +2, ED
> Comics +2, Penetrators +1, Swingers +1). The lane's own record is
> `hidden_files/cards-17-faces/COVERAGE.md`.

| Set | Front | Back-only | Missing | Of |
| --- | ---: | ---: | ---: | ---: |
| Vice City Narcos | 20 | 4 | 0 | 24 |
| Los Santos Pounders | 20 | 4 | 0 | 24 |
| Backyard Wrestling | 12 | 0 | 0 | 12 |
| The Legends of Ratface | 33 | 0 | 3 | 36 |
| Vice City Club de Fútbol | 19 | 9 | 2 | 30 |
| Liberty City Wrath | 21 | 0 | 3 | 24 |
| Liberty City Swingers | 21 | 1 | 2 | 24 |
| Vice City Manatees | 20 | 1 | 3 | 24 |
| Los Santos Panic | 15 | 5 | 4 | 24 |
| Los Santos Corkers | 10 | 2 | 12 | 24 |
| ED Comics Universe | 19 | 0 | 17 | 36 |
| Right Wing: America's Hero | 16 | 0 | 20 | 36 |
| Delights Dancers | 4 | 0 | 14 | 18 |
| Jack of Hearts Dancers | 8 | 0 | 28 | 36 |
| Nine1Nine Dancers | 7 | 0 | 29 | 36 |
| Liberty City Penetrators | 3 | 0 | 21 | 24 |
| Vice City Flamingos | 5 | 0 | 19 | 24 |
| America's Next Top Hooker | 1 | 0 | 23 | 24 |
| **Total** | **254** | **26** | **200** | **480** |

5 slots have both a front and a back (Tusi Taufua Silver, Marquise
Bernard, Vicki, Victor Maravilla, General Surgeon Pink) — the flip
view shows the back.

## Sources (per set)

- **NiaMeowDB** (`meowdb.com/gta6/collectibles/cards`, 245 files):
  row images (239 slots) + section figures (6 fronts). The row images
  are 360×480 card shots; the figures are 1280×720 held-up pickup
  shots. The page footer asks for credit with a link — the album
  attributes per card (source site + link) and this file names it.
- **GTADB** (`gtadb.net`, 7 files): Delights guide (Vicki front+back),
  Corkers guide (Victor Maravilla front+back — meowdb lists him
  imageless), ED Comics guide (General Surgeon Pink back — front
  already from meowdb), trading-cards hub (Noah Marcus Gold front,
  Jesenia Silver front). All "own PS5 capture", alts name the card,
  variant and view.
- **Push Square** (17 files): Delights guide (Harley, Thelma, Tracy),
  Nine1Nine guide (Aimie Pink, Braelynn Deep Red, Chrissie Pink,
  Georgia Purple, Serena Gold, Julia Bronze), Jack of Hearts guide
  (Kelly Deep Red, Brianna Blue Deep Red, Malena Pink, Zaria Silver,
  MonaLi$a Gold, Lexi Campbell Gold, Pricilla Pace Silver, Jada Watts
  Bronze). The face is the image after "looks like" in each card
  section; the variant was matched by location against GTADB's
  variant-labelled location tables (two independent sources agreeing
  on the spot). Full per-card evidence strings live in the mapping
  (`MAPPING.json`, the `note`/`how` fields) and in the generated file.

## Mapping corrections found in this lane

- The meowdb matcher's `back` flag missed 2 rows whose back-ness is
  only in the image's own alt text ("seen from the back"): Tusi
  Taufua (Silver) and Marquise Bernard. Both are back-only rows; both
  gained a front from a section figure, so they now have front+back.
  The other 26 back rows say "its back held up at pickup" in the alt
  and were already flagged right.
- GTADB/kingy call the JoH/Nine1Nine red card "Red"; the checklist
  has no Red SLOT in those sets (Red is an extra) — the red-family
  slot is Deep Red. Brianna Blue (Red per GTADB) maps to the Deep Red
  slot. Same red→deep-red alias the meowdb matcher uses.
- Jada Watts (Bronze): Push Square says the bungalow is on Bastion
  St, GTADB says Pennwort St — same Port Gellhorn house, bedroom next
  to the bed. The variant is Bronze by elimination (Gold = radio
  tower, Silver = Bobcat Key beach); the street-name disagreement is
  recorded in the mapping note, not resolved silently.

## Published pictures with NO slot (recorded, NOT bundled)

- **Officer XXX** (Delights) — Push Square shows the card, but the
  checklist follows six.mics.dev and has no Officer XXX slot (GTADB
  lists Jason instead). No slot to map to.
- **Armando Ibarra Jr.** (Liberty City Wrath) — meowdb's Wrath section
  figure shows his card, but the checklist has no Armando Ibarra Jr.
  slot in Wrath at all.
- **Angel Cienfuegos (Blue)** (Vice City Flamingos) — the figure
  shows the Blue card (in-game toast says "(Blue)"), but Blue is an
  EXTRA, not one of the 480 slots (the set's Angel slots are Light
  Blue, pink, silver). Mapping it to one of those would be a wrong
  card's face on a slot. Flamingos stays 0/24.

## Zero-coverage sets (no published picture found anywhere)

Flamingos 0/24 and America's Next Top Hooker 0/24 — no source
publishes any card art for them (meowdb is names-only for ANTH; the
Flamingos section figure turned out to be the Blue extra). These stay
honest gaps unless a further source turns up.

## Presentation rules (enforced in code)

- Uncollected: name + silhouette only, never art — `albumArtwork`
  returns the silhouette before it looks at any art.
- Player's own photo beats bundled art; bundled beats the empty slot.
- Back-only slots show the back with a "Back of card" badge; the
  flip view shows the back image when a front+back pair exists.
- Photos are shown as-is (gameplay shots: hand, background, pawn-shop
  UI). No crop, no stretch, no recolour, no "clean up" — the held-up
  figures are shown whole (`object-fit: contain`), never cropped to a
  card-shaped window that would misrepresent the shot.
- The one exception, and only a presentation crop: the 30 wide (16:9)
  photos (6 meowdb section figures + 7 GTADB + 17 Push Square) showed
  the card small in a letterboxed frame, so each was cropped to the
  card's own bounds (measured from the image, 3% margin, never
  stretched or recoloured). The 239 meowdb 3:4 row shots were not
  touched. The first pass measured 11 boxes from contact sheets and
  got them wrong (card cut or missing); those 11 were re-measured
  from the source images directly and re-cropped, and all 30 crops
  were verified on contact sheets before shipping. The crop is
  recorded on each affected record's note, and the bytes/sha256 in
  the manifests are the cropped files'. Tool:
  `hidden_files/v0337-cardart/tools/crop-wide.mjs` (idempotent:
  skips files already portrait).
- The art is lazy-loaded per album view and is NOT in the
  service-worker offline core (see `scripts/finalize-build.mjs` —
  the core list is explicit and card art is not in it).

## Files

- `src/data/card-art.generated.ts` — per-file provenance + per-slot
  art map + coverage. Rebuild: `node scripts/build-card-art.mjs`.
- `scripts/card-art-manifest.json` — the manifest (resolved /
  removed). The takedown moves records here, then rebuilds.
- `scripts/build-card-art.mjs` — manifest → generated file.
- `scripts/remove-card-art.mjs` — takedown (--ids / --all --yes).
- `hidden_files/v0337-cardart/MAPPING.json` — the full mapping the
  generated file was built from (239 meowdb rows + 6 figures + 2
  GTADB hub + 5 GTADB guide + 17 Push Square = 269 records, 13
  skips with reasons).
- `hidden_files/v0337-cardart/MANIFEST.json` — the download manifest
  (bytes + sha256 per file).
- `hidden_files/v0337-cardart/COVERAGE.md` — this file.
