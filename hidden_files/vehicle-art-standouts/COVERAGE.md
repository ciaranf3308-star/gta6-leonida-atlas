# Standout art — coverage + provenance (Vehicle Hub phase 2, 2026-12-01)

## Coverage — 281 front / 0 missing of 281

281 files bundled, 6,273,670 bytes total under
`public/assets/vehicles/` (one 512×256 webp per Standout variant),
with byte-identical pristine originals under
`hidden_files/vehicle-art-standouts/staged/`. Every Standout
variant has a picture: gameta.gg's claim of a picture for every
vehicle was confirmed one-by-one, not assumed — each file was
downloaded from its own variant's page and eyeballed on labelled
contact sheets (15 sheets, all 281 tiles seen:
every tile a distinct vehicle render of the right kind for its
variant; no blanks, no placeholders, no duplicates — all 281
sha256 values are distinct, and distinct from the 277 base files).

| Group | Variants | With picture | Missing |
| --- | ---: | ---: | ---: |
| Leonida Man | 30 | 30 | 0 |
| Retro | 20 | 20 | 0 |
| Ultra-Luxe | 19 | 19 | 0 |
| Street Racer | 17 | 17 | 0 |
| All-Terrain | 17 | 17 | 0 |
| Fine Art | 17 | 17 | 0 |
| Girlypop | 16 | 16 | 0 |
| Blinged Up | 15 | 15 | 0 |
| Ripped & Shredded | 13 | 13 | 0 |
| Patriot | 12 | 12 | 0 |
| Race Bikes | 11 | 11 | 0 |
| Hot Rods | 10 | 10 | 0 |
| Swamp Style | 10 | 10 | 0 |
| DriveShaft Famous | 8 | 8 | 0 |
| Clout Chaser | 8 | 8 | 0 |
| Stock Car | 7 | 7 | 0 |
| Chopper | 7 | 7 | 0 |
| Demolition Derby | 6 | 6 | 0 |
| Mudder | 6 | 6 | 0 |
| Topper | 6 | 6 | 0 |
| Pedal Power | 6 | 6 | 0 |
| Donks | 5 | 5 | 0 |
| Lowriders | 5 | 5 | 0 |
| Law & Order | 5 | 5 | 0 |
| Throwback | 5 | 5 | 0 |
| **Total** | **281** | **281** | **0** |

## Override (standing, do not re-litigate)

The pictures are Rockstar-owned gameplay screenshots. No source
publishes them under a usable licence, so the album previously
shipped honest empty slots for these items until a licence
conversation landed (open decision A9). On 2026-11-30 11:31 GMT the
user overrode that for this personal app — "Yes, scrape and bundle
them anyway" — on the same basis as his 2026-11-28 data-import
override ("IF HE COMPLAINS!! IM USING THIS AS A PERSONAL APP FROM
MY BEDROOM"). On 2026-12-01 ~18:07 he killed the reuse framing
again ("personal project I'm building for myself on the sofa"):
no gameta.gg terms check before shipping — the hub ships on the
standing override like everything else. The override covers
BUNDLING the images. It does NOT cover presenting them as licensed
or verified, and it does NOT cover inventing art. Every record in
`src/data/vehicle-art.generated.ts` carries the plain license line
"Rockstar-owned gameplay screenshot, bundled in this personal app
under the owner override; not licensed, not verified", plus its
source site, source page URL and the image's own URL. Takedown is
`scripts/remove-vehicle-art.mjs` (--ids or --all --yes) — the same
script and manifest as the base pictures.

## DECISION — pictures are ALWAYS visible (no silhouette gate)

Same decision as the base hub (see
`hidden_files/vehicle-art/COVERAGE.md`): Standouts are a browsable
catalogue, not a spoiler set. A player's own photo beats bundled,
bundled beats empty, shown as-is.

## Size + offline core

- **6,273,670 bytes total** for the 281 bundled
  files (same bytes again under
  `hidden_files/vehicle-art-standouts/staged/`). The gameta.gg
  originals are 512×256 webp (12–43 KB each), not the 1536px the
  research assumed — the pages' srcset lists a 1536w render, but
  the file served at every width measures 512×256. There is no
  larger original to fetch; no upscale was done.
- **Lazy-load in the hub** (the `<img>` loads only when its
  variant renders) — same as the base hub.
- **NOT in the service-worker offline core.** No code change was
  needed for this: `scripts/finalize-build.mjs` precaches only
  js/css/woff2 from `dist/assets` plus named files, so the webp
  files under `public/assets/vehicles/` never land in CORE — the
  same as the base vehicle art.

## What each picture is

Every file is the gameta.gg original for that variant: the
per-variant page's hero image, also its og:image, with the page's
alt text naming the variant ("GTA 6 DriveShaft Banshee"). Studio
renders on a pale-grey backdrop (cars), on water (boats), or in
sky (aircraft). Original files, no crop/recolour. Each carries the
site's faint "gameta" watermark baked into the source image,
bundled as-is. No GTABase pictures were used anywhere (see the
base COVERAGE.md for why).

## Catalogue facts — how each field was settled

`src/data/standouts.generated.ts` (281 records,
`standout:<slug>`). `research.json` in this folder carries the
full per-variant parse (page fields, where-to-find + source,
parked spots, map lead, base link, tracker/security/registration).

- **name / group**: the list card AND the page's own Class field
  agree on all 281 (the parser fails loudly on a mismatch).
  Groups are the 25 themed groups in Progress-menu order.
- **maker**: the page's "Maker" fact on all 281 (19 list cards
  lack a maker icon; the pages supply it).
- **baseModelId / baseModelName**: the page's "Based on" link.
  Every page links its base (281/281 resolve to a base catalogue
  id; the page's base name agrees with the catalogue name on all
  281).
- **registerable**: the page's own "Registration" fact where the
  page carries one — 15 pages state "Can't register this vehicle"
  — and derived from the base model everywhere else (266). The
  15 explicit-No pages ALL have non-registerable bases (15/15
  agreement): the page facts and the derivation never contradict
  each other anywhere they overlap. Result: 266 registerable /
  15 non-registerable. The 266 derived values are an
  in-game-verification candidate, not a per-page fact — same
  standing as the base lane's two flagged conflicts (Mallard,
  Clarion). The Standout pages publish no registration fee and no
  sell value (no money paragraph at all), so the hub shows no
  money facts for Standouts — nothing is invented.
- **whereToFind**: the per-variant page's own line, verbatim.
  240 pages carry a "Where to find" line; 41 carry only the intro
  sentence ("The X is a standout vehicle in GTA 6. Built on the
  Y, it is one of a kind.") — recorded as `whereToFindSource:
  'intro-line'` in research.json, shown as-is in the hub, never
  presented as a location sentence.
- **parkedSpots**: the page's spot count (222 × 1 spot, 4 × 2,
  1 × 3), or null where the page publishes none (54 pages — those
  show only a vague area lead, "Somewhere in Port Vice City.",
  recorded as `mapLead` in research.json and NOT used as a pin:
  a vague area is not a position).
- **spawnPinIds**: empty. Linking the 439 fbrito standout-spawn
  pins to these 281 variants is a separate mapping job (fbrito
  titles are approximate community labels) — not in this lane.

## Honest gaps

- Pictures: **0**. Every Standout variant has a staged, visually
  confirmed picture.
- Facts: the 266 derived registerable values need an in-game
  check (the 15 page-stated No values are page-true); the 54
  null parkedSpots are page-true (no spot count published); the
  41 intro-line where-to-find texts are intro sentences, not
  location sentences.
- Pins: no Standout variant has a verified map pin in this lane
  (see spawnPinIds above).
