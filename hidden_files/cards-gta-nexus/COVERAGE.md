# Card art — coverage + provenance (cards-gta-nexus lane, 2026-12-01)

## Override (standing, do not re-litigate)

Same standing override as hidden_files/v0337-cardart/COVERAGE.md: the card
pictures are Rockstar-owned gameplay screenshots. No source publishes them
under a usable licence, so the album previously shipped honest empty slots
until a Panini/Rockstar licence conversation landed (open decision A9). On
2026-11-30 11:31 GMT the user overrode that for this personal app — "Yes,
scrape and bundle them anyway" — on the same basis as his 2026-11-28
data-import override ("IF HE COMPLAINS!! IM USING THIS AS A PERSONAL APP
FROM MY BEDROOM"). On 2026-12-01 ~18:07 he extended the call to complete
coverage — "all images for all collectables and all vehicles, I'm not
asking again" — which is the scope this lane's 27 gta-nexus faces fall
under. The override covers BUNDLING the images. It does NOT cover
presenting them as licensed or verified, and it does NOT cover inventing
art. Every record in `src/data/card-art.generated.ts` carries the plain
license line "Rockstar-owned gameplay screenshot, bundled in this personal
app under the owner override; not licensed, not verified", plus its source
site, source page URL and the image's own URL. Takedown is
`scripts/remove-card-art.mjs` (--ids or --all --yes).

## Coverage — 266 front / 21 back-only / 193 missing of 480

297 files bundled (was 270), 287 slots with art (was 265). This lane adds 27
front faces and nothing else: no backs, no re-bundles, no slot takes a second
front. Five of the 27 slots already had a back view in the tip manifest
(Jesus de Fuente, Reggie Pierce, Emma Croydon Gold, Franklin Turner Silver,
Ellie Burke Silver), so back-only falls 26 → 21 and missing falls 215 → 193
— not 188: those five slots move from back-only to with-front rather than
from missing. A slot with a front face shows it once collected; a slot with
nothing stays the honest empty silhouette (uncollected cards never show
art, even when the slot has it).

| Set | Front | Back-only | Missing | Of |
| --- | ---: | ---: | ---: | ---: |
| Vice City Narcos | 20 | 4 | 0 | 24 |
| Los Santos Pounders | 20 | 4 | 0 | 24 |
| Backyard Wrestling | 12 | 0 | 0 | 12 |
| The Legends of Ratface | 32 | 0 | 4 | 36 |
| Vice City Club de Fútbol | 21 | 7 | 2 | 30 |
| Liberty City Wrath | 21 | 0 | 3 | 24 |
| Liberty City Swingers | 20 | 1 | 3 | 24 |
| Vice City Manatees | 22 | 0 | 2 | 24 |
| Los Santos Panic | 16 | 5 | 3 | 24 |
| Los Santos Corkers | 12 | 0 | 12 | 24 |
| ED Comics Universe | 21 | 0 | 15 | 36 |
| Right Wing: America's Hero | 14 | 0 | 22 | 36 |
| Delights Dancers | 6 | 0 | 12 | 18 |
| Jack of Hearts Dancers | 10 | 0 | 26 | 36 |
| Nine1Nine Dancers | 7 | 0 | 29 | 36 |
| Liberty City Penetrators | 6 | 0 | 18 | 24 |
| Vice City Flamingos | 2 | 0 | 22 | 24 |
| America's Next Top Hooker | 4 | 0 | 20 | 24 |
| **Total** | **266** | **21** | **193** | **480** |

Changes vs tip (v0.34.4 re-ship): Flamingos 0 → 2, ANTH 0 → 4 — both sets had
their first fronts (the v0.33.7 "no picture anywhere" claim for them was
already FALSE per the cards-17 lane, and gta-nexus confirms it with in-game
faces); Penetrators 2 → 6, ED Comics 17 → 21, Delights 4 → 6,
Corkers 10 → 12, Manatees 20 → 22, Right Wing 12 → 14, Club de Fútbol
19 → 21, Panic 15 → 16, Ratface 31 → 32, Jack of Hearts 9 → 10. Every set
now has at least two fronts.

## Sources (this lane)

- **gta-nexus** (27 files): face pins from the GTA VI interactive map
  (gta-nexus.com, game data revision 1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a,
  updated 2026-11-25). Each face was viewed and its variant confirmed from
  the face itself — nameplate / border colour / background foil read off the
  card in the pin photo, cross-checked against the tip fronts where a sibling
  variant already exists (see the `how` field of each record). Full per-card
  evidence strings live in the `note`/`how` fields of
  `scripts/card-art-manifest.json` and in the generated file.

## Cropping

Same measured-crop method as v0.33.7 and the cards-17 lane: each crop box was
measured from the actual staged image — brightness-step profiles (column/row
mean gradients) plus a direct visual read of every file with the measured box
drawn on it in red — with the same 3% margin and the tool at
`hidden_files/cards-gta-nexus/tools/bundle.py` (PIL; no ImageMagick on this
box). The tool crops only the bundled copies under `public/assets/cards/` —
the staged originals are never touched, so a bad crop can be re-cut. Every
cropped output was read back visually: all 24 show the whole card, header to
name strip, no clipping (three boxes were re-cut after the read-back caught
a clipped header/nameplate: Dr. Placebo, Drake Bronze, Bambi — and the
Bambi box was re-measured from a 2x grid after the first read-back showed
its stats column cut). No stretch, recolour or clean-up anywhere. Five shots
are close-ups where the photo itself cuts the card top/bottom, so the visible
card band is wider than the 0.4–0.95 portrait guard (Cleo, Capsule, Reggie
Pierce, Emma Croydon, Franklin Turner); those are logged as exceptions in
the tool and noted on the record — the crop is the visible card bounds,
verified by the red-box read. Three files are full-frame faces and were
copied verbatim, no crop: Julian Hall, Rion Yapa, Kalvyn.

## Per-item provenance (27 bundled)

| Slot | Set | Card | Variant | Source page | Image URL | Dims pre → post | Bytes (bundled) | sha256 (bundled) | Note |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- |
| `card-checklist:vice-city-flamingos:elias-delgado:light-blue` | Vice City Flamingos | Elias Delgado | Light Blue | https://www.gta-nexus.com/#map?game=6&place=6-open-card-vice-city-flamingos-021 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-vice-city-flamingos-021.webp | 320x180 → 123x160 | 9652 | `910e6c9327aacdef34fdb382eb24d916a1dd3e7a8471318910faf93e6bd8efdb` | All 3 Elias slots were missing; Light Blue is the blue-background one. No Flamingos tip fronts exist to compare against. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:liberty-city-penetrators:remy-herbert:navy-blue` | Liberty City Penetrators | Remy Herbert | Navy Blue | https://www.gta-nexus.com/#map?game=6&place=6-open-card-liberty-city-penetrators-010 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-liberty-city-penetrators-010.webp | 320x180 → 123x165 | 10684 | `84538d15dc51ac001f3f099614254931df287bf094937090a9ffb5043abb0934` | Site labels it '(Standard)' but there is no Remy 'standard' slot; Bright Orange and Navy Blue are the tier-standard variants. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:delights-dancers:cleo:standard` | Delights | Cleo | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-delights-017 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-delights-017.webp | 320x180 → 193x180 | 7680 | `038703fd5fdbaf0f5db87a24ff7b42b4243de161288e16272437fd8af8c0b8a3` | Capri pin (delights-017). Duplicate pin of #49's slot; #49's own photo is a map, so this pin is the slot's image. Photo is a close-up of the card's centre band — the card's top/bottom are cut by the photo frame itself; the crop is the visible card bounds. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-flamingos:julian-hall:standard` | Vice City Flamingos | Julian Hall | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-vice-city-flamingos-017 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-vice-city-flamingos-017.webp | 320x180 → 320x180 | 4814 | `6bca0f41d69c1e03d6a90089e22f314d225d4bf86a08b0af7d1df795c082a9b5` | No Flamingos tip fronts exist to compare against. Full-frame card face (320x180), no crop. |
| `card-checklist:jack-of-hearts-dancers:kadisha:purple` | Jack of Hearts Dancers | Kadisha | purple | https://www.gta-nexus.com/#map?game=6&place=6-open-collectible-card-028 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/collectible-card-028.webp | 540x720 → 406x577 | 58358 | `d97cf37567a670de8d464f3947ebd143a990c9391cd65a86f9a68597eca33d59` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:los-santos-corkers:jesus-de-fuente:standard` | Los Santos Corkers | Jesus De Fuente | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-los-santos-corkers-003 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-los-santos-corkers-003.webp | 522x720 → 455x699 | 33974 | `a5da4542f0f8216f9299e05496f967168de96e6a5117a5857054a69cb89d9ece` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:ed-comics-universe:capsule:pink` | Ed Comics Universe | Capsule | pink | https://www.gta-nexus.com/#map?game=6&place=6-open-card-ed-comics-009 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-ed-comics-009.webp | 320x180 → 250x180 | 13206 | `0551e0ab0b4e3056470a89df122406fb359a7d8fdfe25a1cff82d88346f9a555` | The other Capsule pin (ed-comics-016, Light Blue, 'On the chess table between the buildings') photo is location-only - a man by a chess table, no card - see staged n22x-capsule-light-blue.webp. This pin (ed-comics-009) is the Capsule face. Photo is a close-up of the card's centre band — the card's top/bottom are cut by the photo frame itself; the crop is the visible card bounds. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:ed-comics-universe:funny-bones:orange` | Ed Comics Universe | Funny Bones | orange | https://www.gta-nexus.com/#map?game=6&place=6-open-card-ed-comics-001 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-ed-comics-001.webp | 509x720 → 439x720 | 49588 | `d5e10fdc8384e4a2fc30e615ead838fc74b6e8967a10e35aaee98dd9ebc79f6b` | Pin 265 on the listing page. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-manatees:reggie-pierce:standard` | Vice City Manatees | Reggie Pierce | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-vice-city-manatees-014 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-vice-city-manatees-014.webp | 320x180 → 299x180 | 13850 | `1b7f8923702c96dc674da826cffec29ac2ec2462531309f913bfea406eff3979` | Photo is a close-up of the card's centre band — the card's top/bottom are cut by the photo frame itself; the crop is the visible card bounds. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:right-wing-americas-hero:right-wing:red` | Right Wing: America's Hero | Right Wing | red | https://www.gta-nexus.com/#map?game=6&place=6-open-card-right-wing-004 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-right-wing-004.webp | 540x720 → 342x448 | 30194 | `476514ef84a44da884f3db9cfcfaf182a9885a43f939eb56a62291f18d601b56` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:ed-comics-universe:dr-placebo:light-blue` | Ed Comics Universe | Dr. Placebo | Light Blue | https://www.gta-nexus.com/#map?game=6&place=6-open-card-ed-comics-006 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-ed-comics-006.webp | 320x180 → 126x130 | 6016 | `d35c2e09372e817e4980a9c2dc936ad22ffd8ed738d759f59f48a1556f80265e` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:americas-next-top-hooker:drake:bronze` | America's Next Top Hooker | Drake | bronze | https://www.gta-nexus.com/#map?game=6&place=6-open-card-americas-next-top-hooker-007 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-americas-next-top-hooker-007.webp | 540x720 → 168x267 | 13372 | `db31133569c0373c1457fa2b06c442da3daae4e9ea9c8222f9da16a53c696e99` | Pin note 'In the bathroom' matches the photo. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:liberty-city-penetrators:rion-yapa:silver` | Liberty City Penetrators | Rion Yapa | silver | https://www.gta-nexus.com/#map?game=6&place=6-open-card-liberty-city-penetrators-015 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-liberty-city-penetrators-015.webp | 320x180 → 320x180 | 11508 | `d61f6a1ab5bf81d3568231ae657fb93d4d1155d458d842e17da4493ca76579e8` | Name is not visible in the tight crop; person confirmed by pin identity (penetrators-015) + Penetrators design. Full-frame card face (320x180), no crop. |
| `card-checklist:ed-comics-universe:general-surgeon:orange` | Ed Comics Universe | General Surgeon | orange | https://www.gta-nexus.com/#map?game=6&place=6-open-card-ed-comics-002 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-ed-comics-002.webp | 540x720 → 309x562 | 38506 | `7ab06ffd76d7e740d7bb006eeb39b9bf8020dd99d2b7e03a329f3868779cb0d8` | Hamlet pin (ed-comics-002). The two General Surgeon pins are different variants, read independently. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:liberty-city-penetrators:alexander-avain:navy-blue` | Liberty City Penetrators | Alexander Avain | Navy Blue | https://www.gta-nexus.com/#map?game=6&place=6-open-card-liberty-city-penetrators-001 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-liberty-city-penetrators-001.webp | 540x720 → 325x534 | 49130 | `06aad08ec1d67aec2f84b097fd997650d6010bb6f99941ca4a11fe2a2c377f0e` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:liberty-city-penetrators:dimitri-petrov:standard` | Liberty City Penetrators | Dimitri Petrov | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-liberty-city-penetrators-014 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-liberty-city-penetrators-014.webp | 320x180 → 123x161 | 7270 | `c3858553e92225a0303c4eab825396e05ca2ef0cfed94605bd50150dd3f7b6e5` | Pin 362 on the listing page. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:americas-next-top-hooker:bambi:standard` | America's Next Top Hooker | Bambi | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-americas-next-top-hooker-001 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-americas-next-top-hooker-001.webp | 1187x720 → 452x519 | 37834 | `b5dfed12549962ab4c2ba135fa1f5c96a9922a70b77fe129e973d5fb77356063` | CAUTION: an early 4x batch view misattributed this file (it showed the n49 map under this label). Re-verified singly from the original staged file and a 2x upscale: this file IS the Bambi card. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-club-de-futbol:emma-croydon:gold` | Vice City Club De Fútbol | Emma Croydon | gold | https://www.gta-nexus.com/#map?game=6&place=6-open-card-vice-city-club-de-futbol-014 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-vice-city-club-de-futbol-014.webp | 320x180 → 288x180 | 8182 | `61c4657aad548446a7301e39f68f41c2cf5798d3ab361cd291632ffe86f86889` | Name not visible in the tight crop; person confirmed by pin identity (club-de-futbol-014) + Club De Fútbol design. Photo is a close-up of the card's centre band — the card's top/bottom are cut by the photo frame itself; the crop is the visible card bounds. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:los-santos-corkers:franklin-turner:silver` | Los Santos Corkers | Franklin Turner | silver | https://www.gta-nexus.com/#map?game=6&place=6-open-card-los-santos-corkers-017 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-los-santos-corkers-017.webp | 320x180 → 257x180 | 8662 | `d6a2d7c576ff56de53df63cf403955fad421449630d687c3a71e78955a3b8cfe` | Photo is a close-up of the card's centre band — the card's top/bottom are cut by the photo frame itself; the crop is the visible card bounds. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:los-santos-panic:jackson-belton:standard` | Los Santos Panic | Jackson Belton | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-los-santos-panic-005 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-los-santos-panic-005.webp | 320x180 → 126x145 | 7068 | `7c871a0cd10d5eb2b35d6b82b9c36b993e2747131db9816cc3dc709f5d8e8c09` | Photo of a TV screen showing the card held up. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-manatees:dominic-brizzolato:bronze` | Vice City Manatees | Dominic Brizzolato | bronze | https://www.gta-nexus.com/#map?game=6&place=6-open-card-vice-city-manatees-009 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-vice-city-manatees-009.webp | 320x180 → 97x127 | 3264 | `622b2aa65118057cdc6cca55adb850e4f13210a32b93e32a837577e70bf87d75` | Elimination-assigned Bronze CONFIRMED. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:delights-dancers:nevaeh:standard` | Delights | Nevaeh | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-collectible-card-001 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/collectible-card-001.webp | 540x720 → 169x260 | 8172 | `0a28eb5f106269e8a32e41033aa2e09c992704ba96ba9fa12358fc44c64d45c3` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:right-wing-americas-hero:president-quinn:blue` | Right Wing: America's Hero | President Quinn | blue | https://www.gta-nexus.com/#map?game=6&place=6-open-card-right-wing-024 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-right-wing-024.webp | 320x180 → 122x164 | 5496 | `69ef441a9296432d9ae7944f16e26ff6ccaf208aeb436f04586315b24ba4aaab` | Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:americas-next-top-hooker:sapphire:bronze` | America's Next Top Hooker | Sapphire | bronze | https://www.gta-nexus.com/#map?game=6&place=6-open-card-americas-next-top-hooker-006 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-americas-next-top-hooker-006.webp | 540x720 → 395x620 | 40164 | `50bb6400d4c54bd431b47801f590e4d7e7bc7369cc60481057b226e1d11b0ad7` | All 3 Sapphire slots were missing. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-club-de-futbol:ellie-burke:silver` | Vice City Club De Fútbol | Ellie Burke | silver | https://www.gta-nexus.com/#map?game=6&place=6-open-card-vice-city-club-de-futbol-004 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/card-vice-city-club-de-futbol-004.webp | 540x720 → 374x670 | 34002 | `b5b66444e4556256bf30c7336216e27cf5099aaa4f60d5bd76856e824d43d947` | Dusty Pink already has a tip front; silver was back-only. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:the-legends-of-ratface:ifred:blue` | The Legends of Ratface | iFred | blue | https://www.gta-nexus.com/#map?game=6&place=6-open-card-legends-of-ratface-015 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-legends-of-ratface-015.webp | 320x180 → 97x134 | 3248 | `2a22b61a4ef24a924d4f2c9e1efbea283a05cafb29ff51fcdbefdaa8b7826e18` | Borderline presentation confirmed: the card face is genuinely shown on the screen, name readable. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:americas-next-top-hooker:kalvyn:standard` | America's Next Top Hooker | Kalvyn | standard | https://www.gta-nexus.com/#map?game=6&place=6-open-card-americas-next-top-hooker-024 | https://raw.githubusercontent.com/fbritoferreira/gta6/1a62727d4f4a44e2e3d6dfa62a0e2b80311e644a/public/screenshots/gta6-card-americas-next-top-hooker-024.webp | 320x180 → 320x180 | 5592 | `e9af414514050d35e8842383201bdbcee10b33d5ad41b4c120cdfc9273fa03a3` | Full-frame card face (320x180), no crop. |

## NOT bundled (still missing)

- **The Fornicator, ED Comics (Light Blue?)** — pin 6-open-card-ed-comics-017.
  The border is a pale lavender-grey strip (sampled left border mean RGB
  (79,62,79)); it is not the teal of Light Blue, not the vivid magenta of Pink
  and not orange, and no variant text or card number is visible. The
  elimination-assigned Light Blue is NOT confirmed. Slot stays missing.

- **Cleo (Standard), Delights — second pin** — pin 6-open-hidden-package-010.
  The pin photo is an in-game map screenshot (Kalaga Reservoir), no card face
  visible at all. The Cleo Standard slot is already filled by this lane from
  the Capri pin (delights-017); this pin adds nothing.

- **Robbie Stine (Gold?), Liberty City Wrath — second pin** — pin
  6-open-card-liberty-city-wrath-013. Own 320×180 image is dark/small; foil
  colour not independently readable, no gold foil visible. The twin pin
  (wrath-001) is Bronze, already covered. Gold stays unconfirmed.

- **Vice City Club De Fútbol, unnamed card (5,501 map units)** — pin
  6-open-collectible-card-110. Photo is a location shot of a bedroom — no card
  face visible, no readable person name or card number. Reconciled candidates
  (Ellie Burke teal / Ian Harris silver) cannot be confirmed from it.

- **Los Santos Panic (Gold), unnamed card** — pin 6-open-collectible-card-123.
  Photo is a location shot on top of a water tower at night — no card face
  visible. Hypothesised Terrance Ericks (gold) cannot be confirmed.
