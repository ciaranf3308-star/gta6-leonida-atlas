# Other-collectibles art — coverage + provenance (v0.34.0 lane, v0.34.1 crop, v0.34.3 watches, v0.34.4 model matches, wider-collectibles lane)

## Wider-collectibles lane (2026-12-01) — Magazines/books/comics, row by row

Scope: the Magazines/books/comics group (127 fbrito pins + 5 loot
magazines = 132 rows). The 5 loot magazines were already pictured in
v0.34.0; this lane classifies the 127 fbrito pins, row by row.

**The classification.** PowerPyx's magazines guide establishes the
ground truth: 27 unique Magazines/Books/Comics titles, "multiple
spots to find and read most items, and they only need to be read
once to count toward completion". The fbrito "1/2/3" numbers are
spot/issue numbers for the same title, NOT distinct checklist items.
A **distinct item** is a distinct in-game readable title / style /
tattoo design / book. One bundled file per distinct item, mapped to
ONE owning pin (the lowest-numbered pin for that item — the
guide-spot matching proved unreliable, so the owning pin is by
number, not by guide spot). Repeat-spot pins of the same item are
**covered-by-tier**: recorded here and in `research.json`, no
duplicate picture bundled. Aggregate rack pins are NOT distinct
items.

**Arithmetic — 127 pins = 62 distinct owning pins + 62
covered-by-tier pins + 3 not-distinct items.** TOTAL_ITEMS was 79
in this lane's own framing (17 original + 62). Coverage after this
lane: **61 with art / 61 front / 0 back-only / 18 missing of 79, 61
files** (5,036,205 bytes total). The merged total is 115 (17 + 36
watches + 62) — see Coverage below. The 18 missing are ALL style
magazines with no usable published picture anywhere (see below).

**This lane does NO crop** — every file is the published original,
bundled as-is (all PowerPyx files are full-size 1920×1080). The
v0.34.1 crop is a separate presentation step. The 2 VicePulse files
arrived as `.webp` and were converted to `.jpg` (format only, PIL
quality 95) because the test requires `.jpg`; `research.json`
records the staged `.webp` originals' bytes + sha256, the manifest
records the converted `.jpg`.

### The 44 newly pictured items (one owning pin each)

#### 20 readable titles — PowerPyx held-up cover (last image of each guide section)

| Item | Owning pin | What the picture shows |
| --- | --- | --- |
| Orca | magazine-035 | Held-up cover: ORCA — A Whole Different Animal, Robert Gray & Travis Cole, "100,000+ copies sold" |
| Dicked Down in Deep Space | magazine-039 | Held-up cover: DICKED DOWN IN DEEP SPACE: AN ALIEN LOVE SAGA, Benjamin Williams, UFO cover |
| ¡BOMBAZO! | magazine-011 | Held-up cover: issue 2342, ¡AMOR CIEGO!, 247 – Hamlet rack |
| Body Copy | magazine-010 | Held-up cover: issue 79, Beast Mode / Pump Action America, 247 – Hamlet rack |
| Law & Litigation | magazine-065 | Held-up cover: Law & Litigation In Leonida, 4th ed., Patrick Swifte |
| Two Pricks in the Bush | magazine-057 | Held-up cover: Tiffany Pussoir, pink cover |
| Driveshaft | magazine-004 | Held-up cover: issue 193, The Deviant, yellow car, Xero Food Mart – Southside rack |
| PÊCHE | magazine-016 | Held-up cover: issue 69, Trisha Cortez cover |
| Passion B.C. | magazine-056 | Held-up cover: PASSION B.C., Eloise Vermeulen |
| Ratface | magazine-105 | Held-up cover: issue 1, Vermin Vigilante, ED Comics $1.25 #496 March, Ron Stop 'N' Snack – Little Cuba rack |
| Ashes of Glory | magazine-040 | Held-up cover: ASHES OF GLORY, Jacob Jordan Alexander |
| Lights, Camera, Affirmative Action | magazine-061 | Held-up cover: LIGHTS, CAMERA, AFFIRMATIVE ACTION, Camila Fuentes |
| Children of Wizard Wang | book-swap-009 | Held-up cover: CHILDREN OF WIZARD WANG, Brenton Marshall, Dr Froogal |
| Lethal By Design | magazine-041 | Held-up cover: LETHAL BY DESIGN, Tom Everett, A Liberty City Memoir, pistol-blueprint cover |
| Endowed | magazine-007 | Held-up cover: issue 27, The Investment Issue |
| 11:59 | magazine-002 | Held-up cover: issue 137, Survivalist Culture, Eager Beaver Express rack |
| Foiled | magazine-008 | Held-up cover: issue 329, America's Most Abducted Man, Skunk Ape, Eager Beaver rack |
| Manly Gaze | magazine-003 | Held-up cover: issue 36, Legally for Ladies! July 1982, barn loft |
| The Cowboy's Prayer | magazine-030 | Held-up cover: THE COWBOY'S PRAYER IS TO DIE YOUNG, Elijah G. Rubens, 50¢, Jacob's Tavern |
| Trigger Happy | magazine-001 | Held-up cover: issue 99, #1 Firearms Magazine in America, Bad Bitch Edition |

Every pick was visually confirmed from a contact sheet — never
trusted numbering alone. Section pattern throughout the guide: maps
→ spot/rack shot → held-up cover. All shots carry the POWERPYX.COM
watermark (same as the v0.34.0 files, bundled as-is).

#### 7 book swaps — PowerPyx held-up book (last image of each swap section)

| Swap | Owning pin | What the picture shows |
| --- | --- | --- |
| #1 The Wizard's Ruin: Loud Clap of the Night | book-swap-006 | Held-up book: THE WIZARD'S RUIN, Pick Your Path: Fantasy, H. C. Griggs, Watson Bay box |
| #2 Killer Prom | book-swap-010 | Held-up book: KILLER PROM, Pick Your Path: Horror, frog box, Key Lento |
| #3 Thighlander: A Tale of True Scotsmen | book-swap-005 | Held-up book: THIGHLANDER, Pick Your Path: Romance, Southside box |
| #4 Goodnight, Dollface, Goodnight | book-swap-003 | Held-up book: GOODNIGHT, DOLLFACE, GOODNIGHT, Pick Your Path: Mystery, lighthouse box, Vespucci Island |
| #5 Outback Gas Junkie | book-swap-002 | Held-up book: OUTBACK GAS JUNKIE, Pick Your Path: Survival, mushroom box, Waning Sands |
| #6 Humanity vs Space | book-swap-001 | Held-up book: HUMANITY VS SPACE, Pick Your Path: Sci-Fi, boat box, Ambrosia |
| #7 Badlands Revenge: Ride Like Hell | book-swap-004 | Held-up book: BADLANDS REVENGE, Pick Your Path: Western, coffin box, Capri |

The fbrito titles are generic "Book Swap N", scrambled vs PowerPyx;
the mapping is by PowerPyx swap number ↔ fbrito pin position/region.
book-swap-007 was already held as a duplicate of book-swap-010
(Killer Prom, 6.1u).

#### 14 magazine tattoos — PowerPyx studio shot of the unlocked design

The tattoos guide publishes NO held-up shot of the magazine itself;
its pattern is maps → spot shot (Lucia scanning, "Magazine Tattoos
N/17" + "TATTOOS / \<name\>" toast) → studio shots of the unlocked
design. The bundled picture is the **last image in display order**
(the studio shot), uniform with the magazines rule. `how` =
"tattoo". Each manifest note names the second design for two-design
items and states the guide publishes no held-up shot of the magazine
itself.

| Tattoo | Owning pin | What the picture shows |
| --- | --- | --- |
| #1 Freedom Raft | magazine-050 | THE FREEDOM RAFT $565, right arm, Jason |
| #2 Backyard Wrestler Belt & Luchadora | magazine-051 | LUCHADORA $1,580, left arm, Lucia (belt $2,270 torso also unlocked) |
| #3 Humanatee & Seductive Mermaid | magazine-064 | SEDUCTIVE MERMAID $2,130, back left leg, Jason (Humanatee $2,135 also unlocked) |
| #4 Vice City Monster Sculpture | magazine-111 | VICE CITY MONSTER SCULPTURE $2,360, right arm, Jason; spot shot shows the magazine by a broken chair under the Neptune Rises bridge |
| #5 Tower Tarot & High Priestess | magazine-086 | THE HIGH PRIESTESS TAROT $1,350, back left leg, Jason (Tower Tarot $1,350 also unlocked); spot: Hoffman Observatory mattress |
| #7 Tee'd Off Dino | magazine-047 | TEE'D OFF DINO $1,190, torso, Lucia; spot: Dino Golf stone tables |
| #8 Bridge to Enlightenment | magazine-062 | THE BRIDGE TO ENLIGHTENMENT $1,315, left arm, Jason; spot: homeless camp under the wooden bridge, yellow tent |
| #9 Circle of Hell Skull | magazine-042 | CIRCLES OF HELL SKULL $410, head & neck, Lucia |
| #10 Home Sweet Home | magazine-031 | HOME STREET HOME $1,710, right arm, Jason; spot: trailer, Butternut Road |
| #11 Glide or Die Hovercraft | magazine-044 | GLIDE OR DIE HOVERCRAFT $780, torso, Lucia; spot: deck chairs at the crashed hovercraft, Borrachero Sound island |
| #12 Beached Cargo | magazine-073 | BEACHED CARGO $1,540, right leg, Jason; spot: blue container, Wreck of the Meerwunder |
| #13 Wandering Cowboy & Cowgirl | magazine-096 | WANDERING COWGIRL $1,110, right arm, Lucia (Cowboy $1,110 also unlocked); spot: Bonanza church |
| #16 Graffiti Point | magazine-055 | GRAFFITI POINT $1,655, right arm, Lucia; spot: fire-watch tower quarters, Mount Kalaga |
| #17 Even Death & One Life, One Love | magazine-066 | EVEN DEATH CAN'T PART US $1,710, back right leg, Jason (One Life, One Love $1,710 also unlocked); spot: red tent, Lover's Rock |

Three tattoo designs have NO fbrito pin at all (out of scope, noted
here): #6 Men From Mars & Women From Venus (Ambrosia, Spaceship
House yard), #14 Zombie Deer (Grayson, foreclosed Benson office),
#15 Fairyland Forest Gnome (SR-73 S-curve, abandoned trailer roof).

#### 2 style magazines — VicePulse community screenshots

| Item | Owning pin | What the picture shows |
| --- | --- | --- |
| Square Goatee (Jason) | magazine-034 | Jason from behind in the trailer; the magazine lies on the bed, bearded-man cover visible. Best published shot of the pickup. Cross-confirmed by the space4games style-guide hero, which shows the SAME trailer bedroom (same dresser, laundry basket, green bedspread) with Lucia and the same magazine on the bed + WAiNK alert. The hero is NOT separately bundled (same magazine). |
| Dazzle (Lucia hairstyle) | magazine-053 | The Dazzle magazine lying on the round ottoman at the Capri spot (3rd floor); magazine small in frame, glossy cover + barcode visible — best published shot found. Which hairstyle it unlocks is unknown. |

#### 1 scrapbook — Middle East Gamer

| Item | Owning pin | What the picture shows |
| --- | --- | --- |
| Martha and Lyle's Scrapbook | magazine-110 | The open scrapbook held in hands: "LEONIDA LOVEBIRDS STRIKE AGAIN" newspaper cutting with Martha and Lyle photos, taped photo on the right page, heart doodle. (Bonnie & Clyde easter egg — the scrapbook in the trunk of Martha's Vamos in the abandoned shed, Bonanza.) |

### The 62 covered-by-tier pins (no duplicate picture bundled)

Repeat spots of an already-pictured item. The owning pin carries the
picture; these rows show the per-kind empty copy until and unless the
parent chooses alternative (B) below.

| Covered under | Sibling pins (same item, another spot) |
| --- | --- |
| Orca (035) | 045 |
| Dicked Down in Deep Space (039) | 090, 100, 104, book-swap-008 ("An Alien Love Saga" — see decision below) |
| ¡BOMBAZO! (011) | 017, 023, 094 |
| Body Copy (010) | 019, 026 |
| Law & Litigation (065) | 088 |
| Two Pricks in the Bush (057) | 095, 099 |
| Driveshaft (004) | 013, 015, 093, 102, 070 ("DriveShaft: The Deviant") |
| PÊCHE (016) | 022, 025, 098, 084 ("Pêche #69") |
| Passion B.C. (056) | 058, 092, 097 |
| Ashes of Glory (040) | 075, 081, 106, 112, 114 ("Book: Ashes of Glory") |
| Lights Camera Affirmative Action (061) | 079, 108 |
| Lethal By Design (041) | 109 |
| Endowed (007) | 009, 012 |
| 11:59 (002) | 021, 037, 087 ("11:59: Survivalist Culture") |
| Foiled (008) | 024, 038, 048, 077 ("Foiled #329") |
| The Cowboy's Prayer (030) | 054, 067, 069, 107 |
| Trigger Happy (001) | 006, 029 |
| High Rollerz (loot, pictured v0.34.0) | 014, 018, 020, 113 |
| Off the Hook (loot, pictured v0.34.0) | 005, 028, 068 |
| Remote Strike (loot, pictured v0.34.0) | 032, 046, 076 |
| Help Me Help You (loot, pictured v0.34.0) | 072 |
| Bridge to Enlightenment (062) | 078 (same camp — see decision below) |
| Pop Star (style-007) | 033 (second spot — see decision below) |
| Dazzle (053) | 083 (second spot, Port Gellhorn pool) |

### The 3 not-distinct items (not items at all)

| Pin | Why it is not a distinct item |
| --- | --- |
| magazine-063 "Magazine rack: 247 – Hamlet" | Aggregate rack holding ¡BOMBAZO!, Special Friends Force and Body Copy — the titles are the items, the rack is not. |
| magazine-103 "Magazines (Emerald Springs 24/7)" | Aggregate rack holding two unknown magazines. |
| comics-002 "Un Extraño Rescate" | NOT a comic — the Alien Rescue easter egg (South Point Airfield underground lab, code 2341, alien freed). No readable comic exists. VicePulse image shows the bunker control room, 1280×720. |

### The 18 missing styles (no usable published picture anywhere)

PowerPyx publishes no style-magazine guide. space4games has exactly
one hero image (reused for 034 above — the same trailer bedroom).
GTABase is a list with no photos. wikigtavi is a map with no photos.
game-checklists / gta6bugs are tables. Every VicePulse entry with an
image was checked (20 staged webp files): most are 320×180 location
thumbnails where the magazine is not discernible.

| Style | Pin | Sources checked, why nothing is bundleable |
| --- | --- | --- |
| Mutton Chops | style-001 | VicePulse 320×180 thumbnail, magazine not discernible; no other published shot |
| Cat Eyes (Orange Neon & Purple) | style-002 | VicePulse 320×180 thumbnail, magazine not discernible; no other published shot |
| Smokey Blue | style-003 | VicePulse 320×180 thumbnail, magazine not discernible; no other published shot |
| Pixie Cut | style-004 | No VicePulse image (404 both URL patterns); no other published shot |
| Lumberjack | style-005 | No VicePulse image (404 both URL patterns); no other published shot |
| Rose Buzz Cut | style-006 | VicePulse image is a photograph of a TV screen, not a game shot of the magazine |
| Pop Star | style-007 | No VicePulse image (404 both URL patterns); no other published shot |
| Red Braided Cornrows | magazine-036 | No VicePulse image; wikigtavi map only (#86: on the circular building, Waink-scannable) |
| Sunset Blush | magazine-049 | No VicePulse image; wikigtavi map only (#80: atop the bed, Waink-scannable) |
| Beard Style (unnamed) | magazine-052 | No VicePulse image; which beard style it unlocks is unresolved (see decision below) |
| Cowboy Horseshoe Mustache | magazine-059 | No VicePulse image; no published photograph anywhere |
| Tiger Eyes / Pout | magazine-060 | No VicePulse image; no published photograph anywhere |
| Diamond Adorned Pink Cat Eye | magazine-071 | No VicePulse image; identified by elimination (only Belville Lucia make-up style) |
| Black Ear Web Buzz Cut | magazine-074 | No VicePulse image; no published photograph anywhere |
| Light Blonde Wavy Spikes | magazine-080 | VicePulse 320×180 thumbnail, magazine not discernible; no other published shot |
| Gothic Garnet | magazine-082 | VicePulse 320×180 thumbnail, magazine not discernible; no other published shot |
| Floral Bun | magazine-085 | VicePulse 320×180 thumbnail, magazine not discernible; no other published shot |
| Van Dyke | magazine-089 | No VicePulse image for this spot; the duplicate spot's image (magazine-091, same shopping centre) shows a person by a fence with no magazine visible |

6 Lucia styles and several Jason styles have NO fbrito row at all
(High Bun & MyMy Clip, Lilac-Brown 90s Beachy Waves, 80s Pop
Shimmer, Rose High Twin Buns, Spiky Bun & Framing, Green & Red
Shards, Hipster Mustache, Rainbow Leopard, Blonde-Brown Side Part
Curtains, Platinum Undercut Mullet) — out of scope for this lane,
noted here so the gap is visible.

### Decisions taken on ambiguous rows

- **magazine-062 vs magazine-078 (Bridge to Enlightenment).**
  GameSpot's tattoos guide: "As you approach the wooden bridge,
  exit your vehicle and look underneath it. You'll see several tents
  for the homeless. The item is near the yellow tent." The Bridge to
  Enlightenment magazine IS under the bridge by the yellow tent —
  062 and 078 are the same magazine at the same camp (~26u apart).
  Owning pin 062 (lowest-numbered), 078 covered-by-tier.
- **magazine-033 (Abismo Key) vs style-007 (Pop Star).** VicePulse
  page for 033: "Outside the staff-only door, next to a chair. Scan
  it to unlock a make-up style for Lucia" — matches space4games'
  Pop Star location exactly ("beside the chair by the staff
  entrance"); GTABase lists TWO Pop Star entries (#1 staff-only door
  chair, #2 back-of-house chair). Covered-by-tier as a second Pop
  Star spot (owning pin style-007), with the uncertainty recorded:
  if a future guide names a distinct Abismo Key style, re-open.
- **book-swap-008 ("Book: An Alien Love Saga").** Full title is
  "Dicked Down in Deep Space: An Alien Love Saga" by Benjamin
  Williams (gta6map.net wiki; the held-up Dicked Down cover carries
  the subtitle). It sits ~13u from magazine-090 "Book: Dicked Down
  in Deep Space" — same physical book, duplicate spot. Covered
  under Dicked Down (owning pin 039).
- **magazine-041 (Lethal by Design) vs magazine-026 (Body Copy 1).**
  ~16u apart on the same Key Lento rack; gtatown calls both
  "magazine-body-copy-1". The held-up shots prove two different
  books (Body Copy issue 79; Lethal By Design by Tom Everett) in
  Jason's house — both titles kept; Body Copy owning pin 010,
  Lethal owning pin 041.
- **magazine-052 "Beard Style" (Key Lento).** VicePulse: "On the
  bed: read it to unlock a new beard style" (wikigtavi #71 same).
  Which beard style is UNRESOLVED — the only unplaced Jason beard
  style is Hipster Mustache (Tequesta per space4games), which does
  not fit Key Lento, and 034 is already Square Goatee ("Inside the
  trailer, on the bed"). Distinct item, style name unknown, no
  published picture → stays empty.
- **gtatown cross-ref slugs are nearest-neighbour, NOT identity.**
  `scripts/fbrito-collectibles-manifest.json` maps fbrito 130 ↔
  gtatown 94 with ≤10u agreement on 83, ≤100u on 18 — e.g.
  magazine-065 "Law & Litigation" → gtUrl "magazine-bombazo-2",
  magazine-072 "Help Me Help You" → "magazine-foiled-2",
  magazine-040 "Ashes of Glory" → "magazine-off-the-hook-1". They
  were NOT used to re-label pins.
- **2 PowerPyx titles have no row in the app** (out of scope):
  Special Friends Force (#7) and The Johnsons (#22). wikigtavi-only
  titles with no fbrito pin: "The Fornicator, ED Comics", "Are You
  Manifesting?", "The Johnsons Halloween Special".

### Alternative (B) — flagged for the parent, NOT taken

Decision (A), above — one owning pin per distinct item, siblings
covered-by-tier — is what the task text defines, and the watches
lane set the same precedent. Under (A), **83 of the 127 rows still
show the per-kind empty copy** (62 repeat spots + 18 missing styles
+ 3 not-distinct). Alternative (B): share the owning pin's file
across ALL pins of the same title, so every repeat spot shows the
picture (21 rows would stay empty: 18 styles + 3 not-distinct). A
held-up cover genuinely depicts the title, so (B) is defensible
under the task's sharing clause ("unless the image genuinely
depicts both, record the reason") — but it needs the test's "no two
items share one image" assertion and the check script revisited, and
it changes what "covered-by-tier" means. The user's words were "all
images for all collectables" — if he wants every row pictured, (B)
is the follow-up. This lane ships (A) as instructed.

### Sources (this lane)

- **PowerPyx** (`powerpyx.com`, 41 files): all-magazines-books-
  comics-locations (20 held-up covers), all-book-swap-locations
  (7 held-up books), all-magazine-tattoos-locations (14 studio
  shots of the unlocked designs). Full-size 1920×1080 originals
  (guide thumbnails are 300×169; the full files exist at the same
  URL minus the `-300x169` suffix). Two swap files were transient
  404s on first fetch and 200 on direct retry — same URLs, same
  files.
- **VicePulse** (`vicepulse.games`, 2 files): community map
  screenshots for magazine-034 (960×720) and magazine-053
  (320×180). Two URL patterns exist
  (`/images/leonida/gta6-<id>.webp` and
  `/images/leonida/<id>.webp`); the no-prefix retries recovered
  034, 044, 042, 031 and comics-002. Most VicePulse images are
  320×180 location thumbnails where the magazine is not
  discernible — checked, not bundled (see the missing table; the
  checked alternatives are noted in `research.json`).
- **Middle East Gamer** (`middleeastgamer.com`, 1 file): Bonnie and
  Clyde easter egg guide, image 4 — the open scrapbook, 1600×900.

Full per-item provenance (source site, source page, image URL, bytes,
sha256, confirmation note) lives in `research.json` next to this
file; the 18 not-found style records are there too (`found: false`,
note naming the sources checked).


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


## v0.34.1 crop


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

## Coverage — 92 front / 0 back-only / 23 missing of 115

92 records bundled over 88 distinct files, 7,305,234 distinct
bytes (record-counted 7,667,578 bytes — the two shared watch files
counted once per pin that shows them). v0.34.0 shipped 1,352,807
bytes of original JPEGs; v0.34.1 re-encoded the 9 cropped files at
quality 92 (which is why the total grew while the pixel counts
shrank — no upscaling, no downscaling was needed); v0.34.3 added 27
watch originals, 2,269,029 bytes; v0.34.4 added 4 records reusing 2
existing files, so no bytes were added; the wider-collectibles lane
(2026-12-01, section at the top of this file) added 44 files,
3,244,323 bytes, for the 62 distinct Magazines/books/comics items;
the 23 missing are the 5 picture-less watch pins plus the 18
unpicturable style magazines. A collected item shows its picture;
an item with nothing stays the honest empty silhouette, and
uncollected items never show art, even when the item has it.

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

- **PowerPyx** (`powerpyx.com`, 84 files): Hit Kingpin Bowling
  walkthrough (watch pickup shot), all-meditation-spot-locations
  (10 in-world spot shots — the character at the mat with the
  MEDITATE prompt visible, never the map shots), all-magazines-books-
  comics-locations (5 held-up reading shots with the cover/title
  legible, plus 20 more held-up covers, 7 held-up book-swap books
  and 14 tattoo studio shots from the wider-collectibles lane),
  all-luxury-watches-locations (27 pickup shots — 24 the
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
- **VicePulse** (`vicepulse.games`, 2 files): community map
  screenshots for the Square Goatee (magazine-034, 960×720) and
  Dazzle (magazine-053, 320×180) style magazines — see the lane
  section at the top of this file.
- **Middle East Gamer** (`middleeastgamer.com`, 1 file): Bonnie and
  Clyde easter egg guide — the open Martha and Lyle scrapbook
  (magazine-110), 1600×900.

Full per-item provenance (source site, source page, image URL, bytes,
sha256, confirmation note) lives in `research.json` next to this file.

## Zero-coverage list

23 of 115 — 5 Loot Map watch pins and 18 style magazines — with
no published picture anywhere checked. They stay the honest empty
silhouette, and the empty-state copy never calls them cards.

| Pin | Why no picture |
| --- | --- |
| 002 Capri | 2nd-floor bedroom, right side table — model unidentified in every source checked; afleurdenet calls it "Unnamed watch" |
| 011 Key Lento | Apartment bedroom — model unidentified; showgamer's Dolphin Dr Quantum claim is single-source and conflicts with leonidakit's Watson Bay Safehouse placement |
| 012 Rialto Islands | Ashure Chrono — the model is verified real (vicecityhustle "VERIFIED", game-checklists, wikigtavi, poe2db) but no published pickup picture of it exists anywhere checked; image search returns only merch/product photos and promo art |
| 020 Little Cuba | Novak cart-room watch in the triangular house (gamesfuze's two-watch house) — "Novak" only, model unnamed anywhere; the safe watch in the same house is pin 018 |
| 025 Rockridge | Safe, two-men room — model unidentified in every source checked |

The other 18 are style magazines with no usable published picture
anywhere (see the lane section at the top of this file for the
per-row sources checked): Mutton Chops (style-001), Cat Eyes
(style-002), Smokey Blue (style-003), Pixie Cut (style-004),
Lumberjack (style-005), Rose Buzz Cut (style-006), Pop Star
(style-007), Red Braided Cornrows (magazine-036), Sunset Blush
(magazine-049), Beard Style, unnamed (magazine-052), Cowboy
Horseshoe Mustache (magazine-059), Tiger Eyes / Pout
(magazine-060), Diamond Adorned Pink Cat Eye (magazine-071), Black
Ear Web Buzz Cut (magazine-074), Light Blonde Wavy Spikes
(magazine-080), Gothic Garnet (magazine-082), Floral Bun
(magazine-085), Van Dyke (magazine-089). They stay the honest empty
silhouette with the per-kind copy "No published picture for this
magazine yet".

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
  hardcodes TOTAL_SLOTS=480, and mixing these 115 non-cards in would
  corrupt the card counts.
- `scripts/remove-other-collectibles-art.mjs` — takedown (--ids /
  --all --yes).
- `scripts/check-other-collectibles-art.mjs` — static check: manifest
  ↔ generated file ↔ files on disk (bytes + sha256), 92/115 (23
  expected missing: 5 picture-less watch pins + 18 unpicturable
  style magazines), plus the sharing rule: a shared imageUrl needs
  exactly one placement record and noted model-match records.
- `hidden_files/other-collectibles-art/research.json` — the per-item
  research (source site/page/image URL, bytes, sha256, confirmation
  note).
- `hidden_files/other-collectibles-art/RESEARCH.md` — the research
  write-up (what each picture shows, the PowerPyx full-size note,
  the Push Square URL recovery, the unchosen candidates).
- `hidden_files/other-collectibles-art/staged/` — the staged
  originals as downloaded (not committed — the bundled copies under
  `public/assets/other-collectibles/` are the shipped artifacts, and
  the manifest records their bytes + sha256). The 27 watch originals
  are not duplicated here: the bundled files ARE the full-size
  originals (no crop), and the pre-staging downloads live in the
  lane's /tmp/watches/full/ set with the contact sheets and the
  fbrito confirmation screenshots. 206 files in the wider lane's
  staging set: the 61 bundled originals plus the checked candidates
  that were NOT bundled (VicePulse thumbnails, duplicate-spot shots,
  the space4games hero) and the full PowerPyx guide sets the picks
  were chosen from.
- `hidden_files/other-collectibles-art/COVERAGE.md` — this file.
- `hidden_files/other-collectibles-art/tools/crop-wide.mjs` — the
  v0.34.1 crop tool (subject bounds measured from the source images,
  3% margin, 0.4–0.95 aspect guard, idempotent). Adapted from the
  card lane's `hidden_files/v0337-cardart/tools/crop-wide.mjs`,
  which it does not modify.
- `hidden_files/other-collectibles-art/tools/bundle-wider-collectibles.mjs`
  — the wider-collectibles bundler: copies the 44 visually confirmed
  picks from `staged/` into `public/assets/other-collectibles/`
  (originals as-is; the 2 VicePulse `.webp` files converted to `.jpg`,
  format only), appends the manifest records with bytes + sha256.
- `hidden_files/other-collectibles-art/tools/download-candidates.sh`
  — the wider-collectibles downloader (PowerPyx full-size originals,
  VicePulse both URL patterns, Middle East Gamer scrapbook).
- `hidden_files/other-collectibles-art/tools/contact-sheets.py` —
  builds the 24 visual-confirmation contact sheets in `sheets/`
  (PIL; ImageMagick is not installed in this sandbox).
- `hidden_files/other-collectibles-art/tools/update-research-json.py`
  — appends the lane's 44 found + 18 not-found records to
  `research.json` (staged bytes/sha256; pin titles read from the
  pins file; pick mapping parsed from the bundler).
- `scripts/check-wider-collectibles.mjs` — the phone probe for this
  lane (390px, port 4340): one pictured item per kind + one
  covered-by-tier repeat spot + one missing style, 25 checks.
