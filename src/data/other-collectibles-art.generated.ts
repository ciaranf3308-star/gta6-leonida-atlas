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
    note: "Held-up High Rollerz magazine, issue 37, 'A Slice of Vice' cover, read at the Tequesta Retreat gazebo; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 163342,
    sha256: "ba714822805f678aca92d420f568db4da7ba65d18cd707f440c49cb3984d2bab",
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
    note: "Lucia at the small table in the south-east room of the Kingpin bowling alley; the WATCH pickup prompt is on the small item on the table. The watch itself is small in frame, not a close-up of the face — this is the best published shot of the pickup; the guide's other shot for this valuable is only a map. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 34691,
    sha256: "fcd30df9b25cfdd6bd339a129815df7dec7459e78fe5eb3fe7f77006a282263f",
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
    note: "Character standing at the meditation mat on the sandbar off Capri's west coast, MEDITATE prompt visible; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 74938,
    sha256: "e2d1c9fb3a60ac82073b1c04bd183441bbd31a742f2b07ff3f898a4e53967b89",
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
    note: "Lucia on the wooden dock in Buckskin Swamp, mat and MEDITATE prompt visible; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 117216,
    sha256: "5b0810db0b5a3bcfe34203b5dbc33c3d1eb843fae4b481c083d35a541b75f186",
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
    note: "Lucia on the wooden deck by the Emerald River at Camp Moonflower, mat and MEDITATE prompt visible; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 126200,
    sha256: "d3e528bb381aec561f62d8a74d3b6b81673478700814b6ce29e87d59ca6f3a70",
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
    note: "Held-up Off the Hook magazine, issue 54, 'Reel Talk' cover, read at 247 - Key Lento; visually confirmed. (The guide's other shot for it, location-85, is the shared magazine-rack photo also used for RX Men.) Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 151754,
    sha256: "c33b66064de46d976bc0b97f7b6dd0969900bc579a2ed620e18af5ca10cc530e",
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
    note: "Held-up Remote Strike book, 'A Modern Military Memoir' by Alex Z. Jeske, yellow cover, read on the Southwind dock; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 104370,
    sha256: "4e63c9714d54e61b7bccc4dd70ce54a5b55b9cd01169c6a94fcdb096ef8bd708",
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
    note: "Held-up RX-Men comic, ED Comics issue 13 'Paging Dr. Placebo!', read at 247 - Key Lento; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 159587,
    sha256: "627eb94427e5fad07b3093cfcc6d77a5d1a4a39e796458b572aafb160f6efade",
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
    note: "Held-up Help Me Help You Help Me book, 'The Pyramid of Success' by Cecilia Richardson, read in the Belville house living room; visually confirmed. Cropped to the subject bounds for the album face (presentation crop of the gameplay photo; the picture itself is untouched — no stretch, recolour or clean-up).",
    bytes: 107662,
    sha256: "2ce47da65bf00dd2e12a0cd968457e3ed0a9b69021c2f72d77b38325667ae698",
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
