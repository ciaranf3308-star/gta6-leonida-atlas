/**
 * GENERATED — do not edit by hand. Rebuild with:
 *   node scripts/build-other-collectibles-art.mjs
 *
 * Bundled pictures for the 17 non-card collectibles (1 watch,
 * 10 meditations, 5 magazines, 1 WAiNK scan): one record per image
 * file, mapped to its loot item id (never guessed — an ambiguous
 * image stays unmapped). Coverage 17 of
 * 17 items with a front picture, 0 with
 * a back view only, 0 with no published picture
 * anywhere. Per-item coverage lives in
 * hidden_files/other-collectibles-art/COVERAGE.md.
 *
 * Sources: PowerPyx (powerpyx.com — Hit Kingpin Bowling walkthrough,
 * all-meditation-spot-locations, all-magazines-books-comics-locations)
 * and Push Square (pushsquare.com — Key Lento collectibles guide).
 * Every record carries its source site, its source page URL and the
 * image's own URL. The pictures are Rockstar-owned gameplay
 * screenshots bundled in this personal app under the owner's
 * explicit override (2026-11-30) — the ArtworkRef.license on every
 * record says so plainly. They are never "licensed" and never
 * "verified". Takedown:
 * scripts/remove-other-collectibles-art.mjs (--ids or --all --yes).
 * No AI-generated pictures anywhere: an item with no published
 * picture stays the honest empty silhouette in the album.
 *
 * The watch shot shows Lucia at the table with the WATCH prompt
 * visible — the watch itself is small in frame. That is the best
 * published shot of the pickup; it is bundled as-is, and the
 * manifest note says so.
 *
 * The art is lazy-loaded per album view (the <img> loads only when
 * its item renders) and is NOT in the service-worker offline core.
 */
import type { ArtworkRef } from '../domain/album';

/** One bundled image file, with its full provenance. */
export interface BundledOtherCollectiblesArtFile {
  itemId: string;
  kind: string;
  title: string;
  view: 'front' | 'back';
  /** Asset path under the app root (prefix with import.meta.env.BASE_URL). */
  url: string;
  /** The image's own URL on the source site. */
  imageUrl: string;
  sourceSite: string;
  sourcePage: string;
  /** How this image was matched to this item. */
  how: string;
  note: string;
  bytes: number;
  sha256: string;
}

export interface BundledOtherCollectiblesArt {
  front: ArtworkRef | null;
  back: ArtworkRef | null;
}

export const OTHER_COLLECTIBLES_ART_FILES: BundledOtherCollectiblesArtFile[] = [
  {
    itemId: "loot:guide-high-rollerz",
    kind: "magazine",
    title: "High Rollerz, issue 37",
    view: "front",
    url: "assets/other-collectibles/high-rollerz--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location-116.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
    how: "cover",
    note: "Held-up High Rollerz magazine, issue 37, 'A Slice of Vice' cover, read at the Tequesta Retreat gazebo; visually confirmed.",
    bytes: 70133,
    sha256: "61891cb28979c392e485eefd659f0f3b695d3fa059489ffd49abc8f6b4858416",
  },
  {
    itemId: "loot:guide-kingpin-watch",
    kind: "watch",
    title: "Kingpin luxury watch",
    view: "front",
    url: "assets/other-collectibles/kingpin-watch--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-walkthrough-hit-kingpin-bowling-4.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-hit-kingpin-bowling-walkthrough/",
    how: "pickup",
    note: "Lucia at the small table in the south-east room of the Kingpin bowling alley; the WATCH pickup prompt is on the small item on the table. The watch itself is small in frame, not a close-up of the face — this is the best published shot of the pickup; the guide's other shot for this valuable is only a map.",
    bytes: 32514,
    sha256: "c9c64380c327e38f27999615ad17fb9710fe346cd328fecf7b3db12803989f4a",
  },
  {
    itemId: "loot:guide-meditation-jasons-house",
    kind: "meditation",
    title: "Jason's House meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-jasons-house--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-chapter-1-5.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Jason and Lucia meditating cross-legged on the balcony deck at Jason's House, with Lucia's 'Focus on breathing' subtitle; visually confirmed. The guide's other shots for this spot are maps and the Accept-prompt scene.",
    bytes: 43320,
    sha256: "c71d1236d3ad05f486d79b4f325718bddbed8dc8ae2d5b292d3c77831ec03c6a",
  },
  {
    itemId: "loot:guide-meditation-jutting-cliff",
    kind: "meditation",
    title: "Jutting Cliff meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-jutting-cliff--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-5-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Jason standing on the jutting cliff edge above the mine in Mount Kalaga National Park, MEDITATE prompt visible; visually confirmed.",
    bytes: 83611,
    sha256: "592e75de1964440f9be1a6132ca1e816832ca24b0ead5b39af209f881a6aae00",
  },
  {
    itemId: "loot:guide-meditation-red-rocks",
    kind: "meditation",
    title: "Red Rocks meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-red-rocks--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-4-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Lucia at the stone circle with candles in Manifest Canyon, MEDITATE prompt visible; visually confirmed.",
    bytes: 63274,
    sha256: "d8c9e341ae7f77c828ebdbcec1816794686ca28432e7c66c21018418496db7ec",
  },
  {
    itemId: "loot:guide-meditation-seaside",
    kind: "meditation",
    title: "Seaside meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-seaside--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-8-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Jason and Lucia on the rocky outcrop by the sea east of Waning Sands, MEDITATE prompt visible; visually confirmed.",
    bytes: 100137,
    sha256: "6741449d622feee7c009be0267d912dca814b91579206cc4921c287fbeac0f85",
  },
  {
    itemId: "loot:guide-meditation-smooth-sand",
    kind: "meditation",
    title: "Smooth Sand meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-smooth-sand--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-1-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Character standing at the meditation mat on the sandbar off Capri's west coast, MEDITATE prompt visible; visually confirmed.",
    bytes: 65622,
    sha256: "87e43acfc714e2624270dabd37725ef232a2c0fc526dc2ac6b3a9acdcf2f0558",
  },
  {
    itemId: "loot:guide-meditation-swamp",
    kind: "meditation",
    title: "Swamp meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-swamp--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-2-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Lucia on the wooden dock in Buckskin Swamp, mat and MEDITATE prompt visible; visually confirmed.",
    bytes: 56905,
    sha256: "11fdb8b8c120e40e77c66cfd36ded21ab740c3e10ffa8e9afc89e36ad923ca48",
  },
  {
    itemId: "loot:guide-meditation-water-wheel",
    kind: "meditation",
    title: "Water Wheel meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-water-wheel--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-7-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Jason and Lucia at the ruined paper-mill waterwheel in south Moreau, MEDITATE prompt visible; visually confirmed.",
    bytes: 119558,
    sha256: "0a3c91280be625054effe5b5f3e9c32b0873e4fb0b9d64057960108961878c6c",
  },
  {
    itemId: "loot:guide-meditation-waterfall",
    kind: "meditation",
    title: "Waterfall meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-waterfall--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-6-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Lucia at the stone circle with candles on the river rock north-west of Tallaloko, MEDITATE prompt visible; the waterfall itself is out of frame, but this is the spot shot the guide publishes for it.",
    bytes: 68440,
    sha256: "40b8b81f79e85c7917b8358769b763375698b8b05c9f20bad25208bb810f7726",
  },
  {
    itemId: "loot:guide-meditation-worn-stone",
    kind: "meditation",
    title: "Worn Stone meditation",
    view: "front",
    url: "assets/other-collectibles/meditation-worn-stone--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-3-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Lucia on the wooden deck by the Emerald River at Camp Moonflower, mat and MEDITATE prompt visible; visually confirmed.",
    bytes: 74609,
    sha256: "b1cda4d026d62caa953ba1834d63c4257a3a0fcd4f6edeb6eddfbc5bda673944",
  },
  {
    itemId: "loot:guide-mount-kalaga-meditation",
    kind: "meditation",
    title: "Ascent Mountain meditation",
    view: "front",
    url: "assets/other-collectibles/mount-kalaga-meditation--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta-6-meditation-spot-9-3.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
    how: "spot",
    note: "Jason at the stone circle on the Mount Kalaga peak, MEDITATE prompt visible; visually confirmed. In-game the spot is labelled 'Ascent Meditation'.",
    bytes: 144905,
    sha256: "6f897f57766248eb2ae33e4d319be6f1e1a71b1a7d656f0424d5b35961d02db7",
  },
  {
    itemId: "loot:guide-off-the-hook",
    kind: "magazine",
    title: "Off the Hook magazine",
    view: "front",
    url: "assets/other-collectibles/off-the-hook--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location-88.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
    how: "cover",
    note: "Held-up Off the Hook magazine, issue 54, 'Reel Talk' cover, read at 247 - Key Lento; visually confirmed. (The guide's other shot for it, location-85, is the shared magazine-rack photo also used for RX Men.)",
    bytes: 84433,
    sha256: "7f9e89d1612187446137fa74c2d716453aeaedc880f06cf448d135310f25b65d",
  },
  {
    itemId: "loot:guide-remote-strike",
    kind: "magazine",
    title: "Remote Strike magazine",
    view: "front",
    url: "assets/other-collectibles/remote-strike--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location-78.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
    how: "cover",
    note: "Held-up Remote Strike book, 'A Modern Military Memoir' by Alex Z. Jeske, yellow cover, read on the Southwind dock; visually confirmed.",
    bytes: 67861,
    sha256: "853b56c58112173e98e793af6efe02f69eb37af0aec88ab53cef91b2a5541664",
  },
  {
    itemId: "loot:guide-rx-men",
    kind: "magazine",
    title: "RX Men magazine",
    view: "front",
    url: "assets/other-collectibles/rx-men--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location-86.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
    how: "cover",
    note: "Held-up RX-Men comic, ED Comics issue 13 'Paging Dr. Placebo!', read at 247 - Key Lento; visually confirmed.",
    bytes: 81550,
    sha256: "691b7af7e3000c46b6c76ad2b074dc38632b517b8a0bf7de0dbc0d9194e7bc20",
  },
  {
    itemId: "loot:guide-starlet-motel-book",
    kind: "magazine",
    title: "Help Me Help You Help Me",
    view: "front",
    url: "assets/other-collectibles/starlet-motel-book--front.jpg",
    imageUrl: "https://www.powerpyx.com/wp-content/uploads/gta6-magazines-books-comics-location-144.jpg",
    sourceSite: "PowerPyx",
    sourcePage: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
    how: "cover",
    note: "Held-up Help Me Help You Help Me book, 'The Pyramid of Success' by Cecilia Richardson, read in the Belville house living room; visually confirmed.",
    bytes: 67058,
    sha256: "ee2af6cd62b1d618752e97457d9a8cf2f47c77d96da1171bc46f10fc9fa5cf2d",
  },
  {
    itemId: "loot:guide-wonder-whale-scan",
    kind: "waink-scan",
    title: "Wonder Whale sculpture scan",
    view: "front",
    url: "assets/other-collectibles/wonder-whale-scan--front.jpg",
    imageUrl: "https://images.pushsquare.com/f53166cda9996/surfside-dr-collectibles-4.large.jpg",
    sourceSite: "Push Square",
    sourcePage: "https://www.pushsquare.com/guides/gta-6-key-lento-collectibles-and-secrets-walkthrough",
    how: "sculpture",
    note: "The giant illuminated Wonder Whale sculpture at night outside the Sand Crab Cafe, with the 'THE WONDER WHALE' location label; visually confirmed. Push Square's second shot for the scan is only a map. Image URL recovered from the guide's page HTML (the text fetch only lists the first 100 images).",
    bytes: 128877,
    sha256: "50ce31b91409931080e91bd8c0a3f85e0b8ae1c2d4d3ffb4a7e68b5c2a50a478",
  },
];

/** Per-item bundled art, keyed by loot item id. */
export const OTHER_COLLECTIBLES_ART: Readonly<Record<string, BundledOtherCollectiblesArt>> = {
  "loot:guide-high-rollerz": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/high-rollerz--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-kingpin-watch": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/kingpin-watch--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-hit-kingpin-bowling-walkthrough/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-jasons-house": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-jasons-house--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-jutting-cliff": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-jutting-cliff--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-red-rocks": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-red-rocks--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-seaside": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-seaside--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-smooth-sand": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-smooth-sand--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-swamp": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-swamp--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-water-wheel": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-water-wheel--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-waterfall": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-waterfall--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-meditation-worn-stone": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/meditation-worn-stone--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-mount-kalaga-meditation": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/mount-kalaga-meditation--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-off-the-hook": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/off-the-hook--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-remote-strike": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/remote-strike--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-rx-men": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/rx-men--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-starlet-motel-book": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/starlet-motel-book--front.jpg",
      sourceTitle: "PowerPyx",
      sourceUrl: "https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
  "loot:guide-wonder-whale-scan": { front: {
      kind: 'bundled',
      url: "assets/other-collectibles/wonder-whale-scan--front.jpg",
      sourceTitle: "Push Square",
      sourceUrl: "https://www.pushsquare.com/guides/gta-6-key-lento-collectibles-and-secrets-walkthrough",
      license: "Rockstar-owned gameplay screenshot, bundled in this personal app under the owner override; not licensed, not verified",
    }, back: null },
};

export const OTHER_COLLECTIBLES_ART_COVERAGE = {
  "items": 17,
  "withArt": 17,
  "withFront": 17,
  "backOnly": 0,
  "missing": 0,
  "files": 17
};
