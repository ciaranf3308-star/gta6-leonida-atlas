# Card art — coverage + provenance (cards-17-faces lane, 2026-12-01)

## Override (standing, do not re-litigate)

Same standing override as hidden_files/v0337-cardart/COVERAGE.md: the card
pictures are Rockstar-owned gameplay screenshots. No source publishes them
under a usable licence, so the album previously shipped honest empty slots
until a Panini/Rockstar licence conversation landed (open decision A9). On
2026-11-30 11:31 GMT the user overrode that for this personal app — "Yes,
scrape and bundle them anyway" — on the same basis as his 2026-11-28
data-import override ("IF HE COMPLAINS!! IM USING THIS AS A PERSONAL APP
FROM MY BEDROOM"). The override covers BUNDLING the images. It does NOT
cover presenting them as licensed or verified, and it does NOT cover
inventing art. Every record in `src/data/card-art.generated.ts` carries the
plain license line "Rockstar-owned gameplay screenshot, bundled in this
personal app under the owner override; not licensed, not verified", plus its
source site, source page URL and the image's own URL. Takedown is
`scripts/remove-card-art.mjs` (--ids or --all --yes). The override was
explicitly extended to these 16 Push Square faces on 2026-12-01 17:42
("Ship EVERYTHING" — the user was told Push Square bans redistribution and
charges unlicensed publishers retrospectively).

## Coverage — 254 front / 26 back-only / 200 missing of 480

285 files bundled (was 269), 280 slots with art (was 264). This lane adds 16
front faces and nothing else: no backs, no re-bundles, no slot takes a
second front. A slot with a front face shows it once collected; a slot with
nothing stays the honest empty silhouette (uncollected cards never show
art, even when the slot has it).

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

Changes vs v0.33.7: Flamingos 0 → 5, ANTH 0 → 1 (both sets were 0/24 —
the v0.33.7 "no picture anywhere" claim for them was FALSE; v0.33.7 only
checked the dancer guides and missed Push Square's non-dancer guides),
Right Wing 12 → 16, Ratface 31 → 33, ED Comics 17 → 19, Penetrators
2 → 3, Swingers 20 → 21. Every set now has at least one front.

## Sources (this lane)

- **Push Square** (15 files): Flamingos guide (Angel Cienfuegos Pink §8,
  Jude Flores §2, Julian Cruz Bronze §16, Sammy Woodsworth §1), ANTH guide
  (Drake Silver §14), Right Wing guide (Immigrantasma Red §22, President
  Blunt Blue §9, President Blunt Red §7, Right Wing White §5), Penetrators
  guide (Remy Herbert Bright Orange §12), ED Comics guide (Right Wing
  Bronze §34, Side Effect Light Blue §10), Ratface guide (Diddler Blue §6,
  The Ratster Purple §19), Swingers guide (Ichiro Yamada Silver §23). The
  face is the image after "looks like" in each card section; the variant
  was matched by in-game card number and PowerPyx location (two independent
  sources agreeing on the spot). Full per-card evidence strings live in
  the `note`/`how` fields of `scripts/card-art-manifest.json` and in the
  generated file.
- **thedailycheckpoint** (1 file): Vol. 1, Charlie Spears Standard —
  captioned in-game inspection capture ("In-game capture: GTADB"),
  full-frame 1248×1856 portrait face, no crop. NOT a Panini physical design.

## Cropping

The 15 Push Square shots are 900×506 held-up shots whose card occupies
~20–25% of the frame. Each crop box was measured from the actual staged
image — brightness-step profiles (column/row means), vertical-edge y-scans,
and a direct visual read of every file — with the same 3% margin and
0.4–0.95 aspect guard as v0.33.7 (`hidden_files/v0337-cardart/tools/
crop-wide.mjs`). The tool is `hidden_files/cards-17-faces/tools/
crop-wide.mjs`; it crops only the bundled copies under
`public/assets/cards/` — the staged originals are never touched, so a bad
crop can be re-cut. Every cropped output was read back visually: all 15
show the whole card, header to name strip, no clipping. No stretch,
recolour or clean-up anywhere.

## Per-item provenance (16 bundled)

| Slot | Set | Card | Variant | Source page + section | Image URL | Dims pre → post | Bytes (bundled) | sha256 (bundled) | Note |
| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- |
| `card-checklist:vice-city-flamingos:angel-cienfuegos:pink` | Vice City Flamingos | Angel Cienfuegos | pink | Push Square §8 | https://images.pushsquare.com/317785a7e239c/8-angel-cienfuegos-card-location-5.900x.jpg | 900x506 → 279x401 | 11713 | `90f4f8378381062855b9f2f908ffef11ec8660ccaac3cef3d449684923deadf0` | PS §8: Abismo Key restroom fence (PowerPyx/GTADB location); in-game Card 8 Pink. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-flamingos:charlie-spears:standard` | Vice City Flamingos | Charlie Spears | standard | thedailycheckpoint Vol. 1 | https://thedailycheckpoint.com/wp-content/uploads/2026/11/charlie-spears-standard-gemini.webp | 1248x1856 → 1248x1856 (uncropped) | 405606 | `ac0704b4ec06ddaa47cd0d6d62225d38f7c3ffd60d1eb8cd190e0e406ae66fe9` | thedailycheckpoint Vol. 1: 'Charlie Spears Standard card front, Vice City Flamingos, in-game inspection capture' — captioned 'In-game capture: GTADB'. Full-frame portrait face (1248x1856), no crop. NOT a Panini physical design. |
| `card-checklist:vice-city-flamingos:jude-flores:standard` | Vice City Flamingos | Jude Flores | standard | Push Square §2 | https://images.pushsquare.com/e03c7644738ef/2-jude-flores-card-location-5.900x.jpg | 900x506 → 294x371 | 19148 | `b6b3886a85d00a8f59b73b98fa31d4521dd2ed4bcabe206b54e965e15e019bac` | PS §2; in-game Card 2 Standard. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-flamingos:julian-cruz:bronze` | Vice City Flamingos | Julian Cruz | bronze | Push Square §16 | https://images.pushsquare.com/7e48ec2d36eb0/16-julian-cruz-card-location-5.900x.jpg | 900x506 → 289x355 | 22763 | `24d96209cc1e23710b37727f97f70ae2ec2a99f9a6059f04dcfb3bcc39bdeeff` | PS §16: red/white mobile home bookshelf, Port Gellhorn (PowerPyx); in-game Card 16 Bronze. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:vice-city-flamingos:sammy-woodsworth:standard` | Vice City Flamingos | Sammy Woodsworth | standard | Push Square §1 | https://images.pushsquare.com/fe8ee7fe3c684/1-sammy-woodsworth-card-location-5.900x.jpg | 900x506 → 294x361 | 27517 | `9bd4aa31b7147e24e4ff8e85e6bbf15ac7be7f5e56ca2f5f0908d81aa4cedd88` | PS §1 ('This is what it looks like'); in-game Card 1 Standard. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:americas-next-top-hooker:drake:silver` | America's Next Top Hooker | Drake | silver | Push Square §14 | https://images.pushsquare.com/26217a4e1db2b/14-drake-card-location-3.900x.jpg | 900x506 → 280x366 | 19180 | `46dd3ad17a1df0257bd9ba6bf8537cd8211d8b2099a68619ea87fe0928a7f084` | PS §14: island E/SE of Key Lento, tent + deck chair; in-game Card 14 Silver (GTADB/IGN/exputer agree Silver). Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:right-wing-americas-hero:immigrantasma:red` | Right Wing: America's Hero | Immigrantasma | red | Push Square §22 | https://images.pushsquare.com/cc72fbf069ce2/22-immigrantasma-card-location-5.900x.jpg | 900x506 → 275x386 | 26203 | `63ecd45a7bf2944f7043d235d81da8fca13b71ccb9996e1636b069a47752868f` | PS §22: Abismo Key toilets, on top of toilet (PowerPyx); in-game Card 22 Red. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:right-wing-americas-hero:president-blunt:blue` | Right Wing: America's Hero | President Blunt | blue | Push Square §9 | https://images.pushsquare.com/a207ee6d5fded/9-president-blunt-card-location-5.900x.jpg | 900x506 → 279x361 | 35348 | `59532474d94f541a98676e1e3e82f138afcba23a8645b6f7153f54788cafabb0` | PS §9: orange sofa, Old Post Rd bunker; in-game Card 9 Blue. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:right-wing-americas-hero:president-blunt:red` | Right Wing: America's Hero | President Blunt | red | Push Square §7 | https://images.pushsquare.com/c51ba9013923d/7-president-blunt-red-card-location-7.900x.jpg | 900x506 → 289x361 | 29095 | `aa91b25cd6609d98f8e4de0b35129bdd63ab55981f7083a2e0c5e6142a5c5f32` | PS §7: I-404 billboard, Port Gellhorn; in-game Card 7 Red. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:right-wing-americas-hero:right-wing:white` | Right Wing: America's Hero | Right Wing | white | Push Square §5 | https://images.pushsquare.com/b39ec04960834/right-wing-2.900x.jpg | 900x506 → 289x361 | 19420 | `0071bdcfa7e8065c4a54d1a5cef957d825e031e324e94e4be85b2ccd05b142b8` | PS §5: bulletin board, Redshaw's Gas & General Store, Mount Kalaga (PowerPyx); in-game Card 5 White. No pickup toast visible in-frame; face, name and stats fully legible. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:liberty-city-penetrators:remy-herbert:bright-orange` | Liberty City Penetrators | Remy Herbert | Bright Orange | Push Square §12 | https://images.pushsquare.com/c141770c5d505/12-remy-herbert-card-location-5.900x.jpg | 900x506 → 279x345 | 27667 | `fa085356b3dd5897e83abc4eb9dbbc7f052c2914ad19ba608f6c746ccd3c21f5` | PS §12: basketball cage, Surfside Dr, Key Lento, by backpack (GTADB hub + thedailycheckpoint confirm Orange at that court); in-game Card 12 Bright Orange. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:ed-comics-universe:right-wing:bronze` | Ed Comics Universe | Right Wing | bronze | Push Square §34 | https://images.pushsquare.com/1c2fb6918295f/34-right-wing-card-location-7.900x.jpg | 900x506 → 279x371 | 24296 | `364fb2d351169814bdb58454b8cbd08b44cf99acc2720a134e1a10fb7704745b` | PS §34: 247 Gas roof, Key Lento, next to slushy cup (PowerPyx); in-game Card 34 Bronze. ED Comics 'Right Wing' card, NOT the Right Wing: America's Hero set card. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:ed-comics-universe:side-effect:light-blue` | Ed Comics Universe | Side Effect | Light Blue | Push Square §10 | https://images.pushsquare.com/0071cca1f36e4/10-side-effect-card-location-5.900x.jpg | 900x506 → 279x350 | 24876 | `c9b80894282611dddaf3192cd7c3b12d4f5094da0b77981cee2eb52b775be7de` | PS §10: bedroom, Port Gellhorn trailer (PowerPyx); in-game Card 10 Blue — checklist 'Light Blue' = PowerPyx 'Blue'. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:the-legends-of-ratface:diddler:blue` | The Legends of Ratface | Diddler | blue | Push Square §6 | https://images.pushsquare.com/054f84132bf38/6-diddler-card-location-5.900x.jpg | 900x506 → 280x371 | 15441 | `9ea2b2b66e05d7b50f894f18f622e81bb038906a4c0f8e2a303f677172337eac` | PS §6: locker beneath bleachers, Aqua Stadium, Gloriana Key (PowerPyx); in-game Card 6 Blue. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:the-legends-of-ratface:the-ratster:purple` | The Legends of Ratface | The Ratster | purple | Push Square §19 | https://images.pushsquare.com/12de891cc3a72/the-ratster-6.900x.jpg | 900x506 → 257x356 | 22962 | `f6a0f1facaac1c2d1d14a07c4424d4af4d98358cdf7bb6a803d24fa9b89c91e8` | PS §19: rail at top of Buckskin Swamp lookout tower (PowerPyx); in-game Card 19 Purple. Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |
| `card-checklist:liberty-city-swingers:ichiro-yamada:silver` | Liberty City Swingers | Ichiro Yamada | silver | Push Square §23 | https://images.pushsquare.com/53fc410c90354/ichiro-yamada-card-location-7.900x.jpg | 900x506 → 294x361 | 28116 | `b15e60c2e77b499140b1df9fb904d8a12aa479f7de2214ee3c8cd8b49d7d0626` | PS §23: Port VC Terminal E baggage room, big wooden table (PowerPyx); in-game Card 23 Silver (GTADB/exputer/thegameswiki/showgamer/retrobroker confirm Silver). Cropped to the card bounds for the album face (presentation crop of the gameplay photo; the card art itself is untouched — no stretch, recolour or clean-up). |

## NOT bundled

- **Funny Bones (Orange), ED Comics** — `card-checklist:ed-comics-universe:
  funny-bones:orange`. NO IMAGE EXISTS on the Push Square ED guide §27
  (re-checked 2026-12-01 19:17 UTC two ways: the §27 section carries only
  the guide's header hero, a reused General Surgeon Pink face). The lane
  bundles 16, not 17. Follow-up lead: gta-nexus pin 265 ("Funny Bones —
  Image available — At the top of the water tower", matching the audit's
  PowerPyx Orange spot) — but the image URL is not retrievable via text
  fetch (JS map; raw HTML curl HTTP 403) and the pin carries no variant
  while Funny Bones has 3 real slots (Light Blue, orange, pink). The full
  171-pin live-browser gta-nexus pass may retrieve it; confirm the variant
  from the face before bundling.
- **Malena (Deep Red), Jack of Hearts** — belongs to the separate
  cards-complete-set branch (already bundled there from Push Square). This
  lane bundles nothing for Malena: Vol 3 shows Malena (Pink) only, Pink and
  Deep Red are separate checklist slots (both checklistSlot:true), and Pink
  is already covered in this worktree.

## Reconciliation — thedailycheckpoint Vol 2 / Vol 3 / gta-nexus sample

Every face in Vol 2 (21 pictured, 30 Nov) and Vol 3 (19 pictured, 1 Dec)
and the 6-pin gta-nexus sample was matched by person+variant+set against
the checklist (597 items) and the art file (269 records / 264 slots).
Result: ZERO new faces to bundle — 38 of the 40 guide faces were already
covered, Drake Silver was already staged in this lane's 16, and Officer
XXX has no checklist row at all (neither slot nor extra). The full
per-face table lives in `STAGED.json` under `reconciliation`.

- Vol 2: 20 already-covered (Dartanyon Pearson, Victor Maravilla, Carl
  Camp, Marquise Bernard, Santiago Lopez, Bingo Johnson, Laki Maivia
  Bronze, Lionel Taber, all 12 Backyard Wrestling), 1 already staged
  (Drake Silver). Robbie Stine "Certified Autograph" Panini design
  excluded — not an in-game face.
- Vol 3: 18 already-covered (Delights Harley/Thelma/Tracy/Vicki, all 8
  JoH, all 6 Nine1Nine), 1 no-slot (Officer XXX).
- Naming notes resolved: checklist uses "Aimie" only (gta-nexus "Amie
  (Pink)" is the same slot, already covered); JoH "Red" is an extra,
  "Deep Red" is the real slot (alias "dark red").
- gta-nexus sample: Vicki already-covered; Kyle Lewicki already-covered
  (all 3 variants have fronts); Rion Yapa VARIANT-UNDETERMINED (pin 366
  has an image, no variant label; 3 real slots unpictured; URL
  unretrievable) — not bundled; Dimitri Petrov UNRETRIEVED (single
  Standard slot, variant determined; pin 362 flagged "Image available"
  but no URL retrievable via text fetch) — not bundled, do not block.
- gta-nexus remainder: a full 171-pin pass is running separately — do not
  wait for it; its finds are a follow-up lane, not this one.

## Takedown

`scripts/remove-card-art.mjs` works generically off the manifest's
`resolved` list by slot id — no per-item list to update. All 16 slots are
in `resolved` with matching files on disk (the card-art unit test verifies
bytes + sha256 per file), so `--ids <any of the 16 slot ids>` removes
exactly that file + record, and the slot falls back to the honest empty
silhouette. Verified by inspection + the passing suite; the script itself
is unchanged.
