# Other collectibles art — research (2026-12-01)

**17 of 17 found.** Every one of the 17 non-card collectibles has a
visually confirmed published picture, all from the first source named
for it — no second-source hunting was needed.

Provenance standard follows the v0.33.7 card-art lane: every staged
image is a Rockstar-owned gameplay screenshot, bundled in this personal
app under the owner override (2026-11-30, "Yes, scrape and bundle them
anyway"); never presented as licensed or verified, never AI-generated.
Full per-item provenance (source site, source page, image URL, bytes,
sha256) lives in `research.json`.

## Watch (1/1)

| Item | Source | What the picture shows |
| --- | --- | --- |
| Kingpin luxury watch | PowerPyx, Hit Kingpin Bowling walkthrough | Lucia at the small table in the bowling alley's south-east room, WATCH pickup prompt on the item. The watch itself is small in frame — this is a pickup shot, not a close-up of the face; the guide's other shot for this valuable is only a map. |

## Meditations (10/10)

All from the PowerPyx meditation-spots guide. Each spot's page
publishes three shots (wide map, zoomed map, in-world spot); the staged
file is the in-world spot shot in every case — the character at the mat
with the MEDITATE prompt visible. PowerPyx's file numbering is shuffled
(water wheel = spot-7, jutting cliff = spot-5, waterfall = spot-6);
the mapping below is by the guide's section order, verified visually.

| Item | Staged image |
| --- | --- |
| Jason's House | Jason and Lucia meditating cross-legged on the balcony deck ("Focus on breathing") |
| Smooth Sand | Character at the mat on the sandbar off Capri's west coast |
| Swamp | Lucia on the wooden dock in Buckskin Swamp |
| Worn Stone | Lucia on the deck by the Emerald River at Camp Moonflower |
| Red Rocks | Lucia at the stone circle with candles in Manifest Canyon |
| Water Wheel | Jason and Lucia at the ruined paper-mill waterwheel in south Moreau |
| Jutting Cliff | Jason on the cliff edge above the mine in Mount Kalaga National Park |
| Waterfall | Lucia at the stone circle on the river rock NW of Tallaloko — the waterfall itself is out of frame |
| Seaside | Jason and Lucia on the rocky outcrop east of Waning Sands |
| Ascent Mountain | Jason at the stone circle on the Mount Kalaga peak (in-game label: "Ascent Meditation") |

## Magazines (5/5)

All from the PowerPyx magazines/books/comics guide. Each staged file
is the held-up reading shot with the cover/title legible.

| Item | Staged image |
| --- | --- |
| High Rollerz, issue 37 | Held-up magazine, "A Slice of Vice" cover, Tequesta Retreat gazebo |
| Off the Hook | Held-up magazine, issue 54, "Reel Talk" cover, 247 – Key Lento |
| Remote Strike | Held-up book, "A Modern Military Memoir" by Alex Z. Jeske, yellow cover, Southwind dock |
| RX Men | Held-up comic, ED Comics issue 13 "Paging Dr. Placebo!", 247 – Key Lento |
| Help Me Help You Help Me | Held-up book, "The Pyramid of Success" by Cecilia Richardson, Belville house |

Note: the guide reuses one magazine-rack photo (location-85) for both
RX Men and Off the Hook; the staged files are each item's own held-up
close-up (location-86 and location-88), not the shared rack shot.

## Scan (1/1)

| Item | Source | What the picture shows |
| --- | --- | --- |
| Wonder Whale sculpture scan | Push Square, Key Lento guide | The giant illuminated Wonder Whale sculpture at night outside the Sand Crab Cafe, with the "THE WONDER WHALE" location label. Push Square's second shot for the scan is only a map. |

## Notable

- **PowerPyx full-size images**: the guide text only exposes 300×169
  thumbnails, but the full 1920×1080 files exist at the same URL minus
  the `-300x169` suffix. All staged PowerPyx files are the full-size
  originals. One download (Waterfall spot-6-1) hit a Cloudflare
  "One moment, please..." challenge on the first attempt after ~50 rapid
  requests; a single retry after a 20 s pause succeeded. No site blocked
  fetching outright.
- **Push Square image URLs**: the text fetch only lists the first 100
  images on the page, so the Wonder Whale shots' URLs were recovered
  from the guide's page HTML (`surfside-dr-collectibles-4.large.jpg`).
- **Unchosen candidates** (maps, rack shots, Accept-prompt scene, etc.)
  are kept in `staged/_candidates/` for reference; the 17 staged finals
  sit at the top of `staged/`.

## Files

- `research.json` — per-item provenance (source site/page/image URL,
  bytes, sha256, confirmation note)
- `staged/` — 17 staged finals, named
  `<itemId>--<view>.jpg` (original `.jpg` format kept, no conversion)
- `staged/_candidates/` — the other downloaded shots from the same
  guide sections, not used
