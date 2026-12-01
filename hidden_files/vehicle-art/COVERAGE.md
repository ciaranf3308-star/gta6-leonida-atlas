# Vehicle art — coverage + provenance (vehicle-hub data lane, 2026-12-01)

## Coverage — 277 front / 0 missing of 277

277 files bundled, 6,098,264 bytes total (5.8 MiB) under
`public/assets/vehicles/` (one 512×256 webp per base model), with
byte-identical pristine originals under
`hidden_files/vehicle-art/staged/`. Every base model has a picture:
gameta.gg's claim of a picture for every vehicle was confirmed
one-by-one, not assumed — each file was downloaded from its own
vehicle's page and eyeballed on labelled contact sheets (14 sheets,
all 277 tiles seen: every tile a distinct vehicle render of the right
kind for its category; no blanks, no placeholders, no duplicates —
all 277 sha256 values are distinct).

| Category | Vehicles | With picture | Missing |
| --- | ---: | ---: | ---: |
| Cars | 157 | 157 | 0 |
| Bikes | 29 | 29 | 0 |
| Watercraft | 28 | 28 | 0 |
| Aircraft | 16 | 16 | 0 |
| Service | 47 | 47 | 0 |
| **Total** | **277** | **277** | **0** |

## Override (standing, do not re-litigate)

The pictures are Rockstar-owned gameplay screenshots. No source
publishes them under a usable licence, so the album previously
shipped honest empty slots for these items until a licence
conversation landed (open decision A9). On 2026-11-30 11:31 GMT the
user overrode that for this personal app — "Yes, scrape and bundle
them anyway" — on the same basis as his 2026-11-28 data-import
override ("IF HE COMPLAINS!! IM USING THIS AS A PERSONAL APP FROM
MY BEDROOM"). The override covers BUNDLING the images. It does NOT
cover presenting them as licensed or verified, and it does NOT cover
inventing art. Every record in
`src/data/vehicle-art.generated.ts` carries the plain license line
"Rockstar-owned gameplay screenshot, bundled in this personal app
under the owner override; not licensed, not verified", plus its
source site, source page URL and the image's own URL. Takedown is
`scripts/remove-vehicle-art.mjs` (--ids or --all --yes).

## DECISION — pictures are ALWAYS visible (no silhouette gate)

Vehicles are a browsable catalogue, not a spoiler set, so there is
NO silhouette gate in the hub (unlike cards, where art shows only
once collected). A player's own photo beats bundled, bundled beats
empty, shown as-is. Recorded here so the user can correct it: if he
wants art hidden until Driven, the app worker flips that one rule —
the data and manifest do not change.

## Size + offline core — read before the app lane builds the hub

- **6,098,264 bytes total** for the 277 bundled files (12,196,528
  counting the pristine copies under `hidden_files/vehicle-art/
  staged/`). That is far below the research estimate of 8–40 MB:
  the gameta.gg originals are 512×256 webp (12–43 KB each), not the
  1536px the research assumed — the pages' srcset lists a 1536w
  render, but the file served at every width measures 512×256
  (verified: the w_1536 download of the Futo image is 512×256,
  17,938 bytes vs the raw file's 18,812). There is no larger
  original to fetch; no upscale was done.
- **Lazy-load in the hub** (the `<img>` loads only when its vehicle
  renders) — the app worker's job.
- **NOT in the service-worker offline core.** No code change was
  needed for this: `scripts/finalize-build.mjs` precaches only
  js/css/woff2 from `dist/assets` plus named files, so the webp
  files under `public/assets/vehicles/` never land in CORE — the
  same as the other-collectibles art. Do not add them to the
  precache list.

## What each picture is

Every file is the gameta.gg original for that vehicle: the
per-vehicle page's hero image, also its og:image, with the page's
alt text naming the vehicle ("GTA 6 '85 Karin Futo"). Studio renders
on a pale-grey backdrop (cars), on water (boats), or in sky
(aircraft). Original files, no crop/recolour. Each carries the
site's faint "gameta" watermark baked into the source image,
bundled as-is. No GTABase pictures were used anywhere: GTABase's
vehicles page explicitly prohibits copying/scraping a substantial
part of it — GTABase was read only for its "Can Be Registered"
field (reference only, see below).

## The two list disputes — settled

### 1. '85 Karin Futo vs Pegassi Tempesti — Futo IN, Tempesti OUT

- gameta.gg's own cars page lists **'85 Karin Futo** with an image
  (`media/vehicles/game/85-karin-futo.webp`) and its per-vehicle
  page says **Class: Coupes** and "against the other 17 coupes" —
  it is the 18th Coupe. (Its list-card "Style: Sports" is what made
  game-checklists/timesaver file it under Coupes while the card
  looked like a Sports car; the page's own Class field settles it.)
- **Pegassi Tempesti appears nowhere on gameta.gg**: zero hits in
  all six list pages (cars, bikes, boats, aircraft, service,
  standout, index) and zero mentions across all 277 per-vehicle
  pages. It is the stray entry fullsweepmap flagged ("may be a stray
  entry", beside the real Pegassi Tempesta supercar) and is NOT one
  of the 157 cars. The catalogue has no Tempesti.
- Coupes are therefore the research's 17 named + Futo = 18.

### 2. Muscle / Sports / SUV split of the 63 "Other cars" — from each page's Class field

| Class | Count | Members |
| --- | ---: | --- |
| Muscle Cars | 26 | '65 Albany Buccaneer, '55 Declasse Bobcat 500, '72 Declasse Tulip, '65 Dundreary Chino, '64 Invetero Coquette, Vapid Dominator, Vapid Dominator ASP, Vapid Dominator GT, '65 Vapid Dominator, '59 Albany Devanity, '70 Vapid Ganado, Bravado Gauntlet Hellfire, '69 Bravado Gauntlet Custom, '50 Albany Hermes, '77 Albany Manana, '77 Imponte Phoenix, '72 Declasse Picador, '56 Vapid Slamvan, '68 Classique Stallion, '78 Declasse Tulip M-100, '74 Declasse Vamos, Declasse Vigero ZX Convertible, '67 Declasse Yosemite, '55 Vapid Stanier, '72 Schyster Deviant, '67 Sirius Transgressor |
| Sports Cars | 13 | Bravado Banshee, Grotti Carbonizzare, Pfister Comet S2, '88 Pfister Comet, Invetero Coquette, Invetero Coquette D10, Pfister Growler, '64 Declasse Mamba GT, Pfister Neon, Benefactor Schafter V12, '85 Übermacht Sentinel, Emperor Sultan, Reynolds Kit Car |
| SUVs | 23 | Vapid Aleutian, Karin Allander, Pfister Astron, Gallivanter Baller, Gallivanter Baller ST-D, Albany Cavalcade XL, '82 Canis Crawler, Bravado Dorado, Benefactor Dubsta, Declasse Granger, Declasse Granger 3600LX, Bravado Gresley XT, '95 Annis Hellion, Buckingham Jubilee, Canis Kamacho, Dundreary Landstalker XL, Canis Mesa, Vapid Montagne, Vapid Montagne XL, Übermacht Rebla GTS, Pegassi Toros, Benefactor XLS, '70 Vapid Riata |

Note the two Riatas are different vehicles: **'70 Vapid Riata is an
SUV**; the plain Vapid Riata is a Pickup. The Reynolds Kit Car is a
Sports Car (and is not registerable — see below).

## Catalogue facts — how each field was settled

`src/data/vehicles.generated.ts` (277 records, `vehicle:<slug>`).
`research.json` in this folder carries the full per-vehicle parse
(page fields, money paragraph, intro, spots, standout count).

- **name / maker**: the page's full name (breadcrumb = list-page alt
  text, agreed on all 277). Maker is the page's "Maker" field where
  present (74 vehicles); otherwise the name's brand prefix (203) —
  every name starts with its maker after an optional year token.
  Edge cases: Taxi → Vapid (gameta.gg gives no maker; Vapid per
  gta6database "Taxi from Vapid: the Stanier G2 in taxi livery",
  GTABase's Taxi page being the Vapid Stanier G2 Taxi, and
  gameta.gg's own Taxi page noting the cheat "spawns a Vapid
  Stanier G2 Taxi"); MTL CR5013 → MTL; Clarion → Clarion, Blade 500
  → Blade, Speeder 700 GT → Speeder (single-word names used as
  maker, as with Seashark/Calder/Rugger); Dump → MTL, Lifta and TH42
  Telehandler → HVY, B3000 Excavator → Brute (all four from the
  pages' own Maker fields).
- **subClass**: cars + service from the page's Class field;
  bikes/watercraft/aircraft from the page's Style field. Bikes map
  to gameta.gg's own 16/7/4/2 split (motorcycle = Dirt Bike /
  Chopper / Sports Bike / Superbike; bicycle = "Bike"; scooter;
  quad). Watercraft styles are Powerboat 11, Workboat 4, Riverboat 3,
  Personal Watercraft 3, Speedboat 3, Yacht 3 — plus the Crest Kayak,
  for which gameta.gg gives no Style: subClass `kayak`, its own kind.
  Aircraft: Jet 4, Plane 6, Helicopter 6.
- **registerable / registerCost**: 247 Yes / 30 No, from each page:
  a "Registration fee" label (or an explicit tracker price in the
  money paragraph) means Yes; a "Can't register this vehicle" line
  means No. Zero unknowns — every page carries one or the other.
  The No list: all 15 non-Mallard aircraft, 7 of 8 military
  vehicles, Brute Taco Van, Hauners Brigade, Brute Police Riot,
  Taxi, Reynolds Kit Car (Ultimate Edition reward), Shift-E FAN-E,
  Walter Cruiser, Calder Torlan. The Yes exceptions worth knowing:
  **27 of 28 boats ARE registerable** per gameta.gg (e.g. Seashark
  Azure $2,150, Clarion $36,750) — the research's single-sourced
  "boats can't be registered" (gta6.house) is wrong on gameta.gg's
  per-model evidence; and 6 of 7 bicycles are registerable (only
  the Walter Cruiser is not).
- **GTABase reference check** (field read only, never pictures):
  agreed on MTL Packer (Yes) and Hauners Rhino Tank (No); read
  Unknown on Lapwing Mallard and Walter Cruiser; disagreed on
  exactly one vehicle, the **Clarion** (GTABase "Can Be Registered:
  No" vs gameta.gg's explicit $36,750 registration cost) — the
  primary source is kept and the conflict is flagged here and on
  the manifest note. The **Lapwing Mallard** is the only
  registerable aircraft (gameta.gg: $32,750 tracker price, no
  "Can't register" line); GTABase reads Unknown for it and
  GTABase-via-digitalnexus states planes can't be registered as a
  blanket rule — again the per-model primary source is kept and
  flagged. Both are genuine in-game-verification candidates, not
  parser errors.
- **sellValue**: the page's stated Sell value (Moses untracked
  payout where given, else the Pay 'n' Spray price). 28 vehicles
  have sellValue null — an honest null: every one of the 28 has
  zero dollar amounts anywhere on its page (all 15 non-Mallard
  aircraft, 7 military, Brigade, Police Riot, Taco Van, Taxi,
  Kit Car, Torlan). Note: other guides quote a different "sell
  value" from the WAiNK scan card (e.g. Futo $1,430 vs gameta.gg's
  $750 Moses payout) — the catalogue carries gameta.gg's payout
  figure, consistently.
- **standoutCount**: from each page's "Standout versions of the X"
  count (fallback: the names listed under "Standout version"). The
  277 counts sum to **281** — exactly gameta.gg's standout total,
  an independent integrity check on the whole parse.
- **whereToFind**: each page's intro paragraph, verbatim. Never a
  guessed pin. Base models have no verified pin source; v1 carries
  text only, and `spawnPinIds` is empty pending the phase-2
  standout-pin link.
- **Trains & trailers excluded** (datamine only, not in the
  Progress menu). **Standouts excluded from v1** (phase 2).

## Honest gaps

- Pictures: **0**. Every base model has a staged, visually
  confirmed picture.
- Facts: the two registerable conflicts above (Mallard, Clarion)
  need an in-game check; the Taxi's Vapid maker is secondary-source
  only; the 28 sellValue nulls are page-true but a WAiNK scan could
  still show a sell figure for some of them.

## Phase 2 — Standouts (2026-12-01, branch `standouts-pictures`)

The 281 Standout variants are covered in
`hidden_files/vehicle-art-standouts/COVERAGE.md` (same pipeline,
same manifest, same takedown script; coverage extended to 558 in
`src/data/vehicle-art.generated.ts`). Standout pictures come from
the same source (gameta.gg per-variant pages) and the same
provenance + takedown basis as the base pictures above.
