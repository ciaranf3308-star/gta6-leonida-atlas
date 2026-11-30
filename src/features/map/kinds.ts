import type { Place } from '../../domain/types';
import type { LayerDefinition } from '../../domain/types';
import type { VicewireIconKey } from './vicewire-icons';

/**
 * The kind system — one distinct kind per thing on the map (v0.33
 * D-2, v0.33.5 shops, v0.33.6 bespoke glyphs). Pure module: no
 * React, no Leaflet, node-testable — the spoiler-visibility rule
 * (features/spoiler/visibility.ts) reads kindForPlace from here, so
 * the map pins, the Find list and the filter drawer all agree on
 * what a place IS. place-icons.tsx re-exports the table + the
 * resolver; the glyph components stay there.
 *
 * Colour codes by KIND (type), never by set or tier — all 18 card
 * sets share one light-blue card pin; tier is text in the name only
 * (no tier filter). No two kinds share a glyph AND a colour
 * (enforced by test); v0.33.6: no two kinds share a glyph at all,
 * and no two share a colour either — loot boxes (yellow open box)
 * and SCOOP containers (teal container) no longer share a glyph,
 * and murals (purple spray can) and flamingos (pink flamingo) no
 * longer share a colour. Colour is the first read, glyph the
 * second; the pair is unique per kind. The KIND colour wins over
 * the layer colour for the kinds below (see pinStyleForPlace in
 * place-icons.tsx); existing shop / gym / interior layer colours
 * stay, and the weapons / gyms / interiors / breakable rows below
 * repeat those layer colours so the table is the single source of
 * truth.
 * v0.33.6: the glyphs are the bespoke literal set (vicewire-icons.tsx)
 * — cards keep the light-blue CARD (no more gem); cars are a RED car
 * silhouette (`car`, no more LifeBuoy steering wheel); hoops are an
 * orange backboard + rim + ball (`hoop`, no more volleyball); loot
 * boxes are a yellow open box (`lootbox`) and SCOOP containers their
 * own teal container (`container`) — the two no longer share a glyph;
 * flamingos are a pink flamingo (`flamingo`); drug stashes keep the
 * violet pill; meteorites are a slate rock (`meteorite`); murals are
 * a purple spray can (`spraycan`); watches are steel grey (`watch`,
 * darkened so the white glyph reads); meditations are a green lotus
 * (`lotus`, no more moon); magazines are a blue magazine (`magazine`);
 * treasure is a gold chest (`chest`, no more star); bottles are a
 * cyan bottle (`bottle`, no more mail); underwater is a deep-blue
 * fish (`fish`, no more waves); equipment is a green kettlebell
 * (`kettlebell`, no more weight); weapons are a lavender pistol
 * (`pistol`, no more crosshair). Drug stashes are NOT the same thing
 * as loot boxes: the sources split them by name (stash/drug/weed/
 * cocaine/cannabis/acid in the name = a stash; a named item = a loot
 * box). See hidden_files/v0333-data/JOIN-REPORT.md for the split.
 */

export type CollectibleKindId =
  | 'cards'
  | 'loot-box'
  | 'drug-stash'
  | 'waink'
  | 'scoop'
  | 'meteorite'
  | 'hoops'
  | 'murals'
  | 'flamingos'
  | 'watches'
  | 'meditations'
  | 'magazines'
  | 'treasure'
  | 'easter-eggs'
  | 'bottles'
  | 'underwater'
  | 'vehicles';

/**
 * v0.33.5 — one distinct icon per SHOP kind, same D-2 rule (colour +
 * glyph, no two kinds sharing a pair): clothes are a rose shirt,
 * hair salons violet scissors, shoe shops orange shoes, tattoo
 * parlours ink-black brush, restaurants red cloche, street food
 * amber pizza, bars purple martini, nightclubs pink disc, convenience
 * stores green storefront, liquor stores dark-red wine, electronics
 * blue TV, gas stations green fuel pump, mod shops grey wrench,
 * Pay 'n' Spray orange spray gun, car washes sky sparkles, vehicle
 * rentals blue key, pawn shops lime three-balls, arcades gold
 * joystick, pool tables teal target, mini golf green flag, comics
 * amber book. v0.33.6: the glyphs are the bespoke literal set
 * (vicewire-icons.tsx) — the shops lane's Lucide names were
 * re-skinned at the merge, keeping the colour + kind table as the
 * contract. Two glyphs were drawn new for this release because the
 * v0.33.5 set had no literal for them: `book` (comics) and
 * `spraygun` (Pay 'n' Spray — NOT the vehicles car; the car is the
 * vehicles kind). The stricter v0.33.5 rule holds across all 42
 * kinds: no two share a glyph, no two share a colour.
 */
export type ShopKindId =
  | 'clothes'
  | 'hair-salon'
  | 'shoe-shop'
  | 'tattoo'
  | 'restaurant'
  | 'street-food'
  | 'bar'
  | 'nightclub'
  | 'convenience-store'
  | 'liquor-store'
  | 'electronics'
  | 'comics'
  | 'gas-station'
  | 'mod-shop'
  | 'pay-n-spray'
  | 'car-wash'
  | 'vehicle-rental'
  | 'pawn-shop'
  | 'arcade'
  | 'pool'
  | 'mini-golf';

export type KindId =
  | CollectibleKindId
  | ShopKindId
  | 'breakable'
  | 'gyms'
  | 'equipment'
  | 'weapons';

/** One key per glyph in the bespoke set (vicewire-icons.tsx). */
export type IconKey = VicewireIconKey;

export const KIND_STYLES: Record<KindId, { color: string; icon: IconKey }> = {
  cards: { color: '#6FB7E8', icon: 'card' },
  'loot-box': { color: '#F2C230', icon: 'lootbox' },
  'drug-stash': { color: '#7C3AED', icon: 'pill' },
  waink: { color: '#A9805B', icon: 'camera' },
  scoop: { color: '#2EC4B6', icon: 'container' },
  meteorite: { color: '#5A6470', icon: 'meteorite' },
  hoops: { color: '#F28C28', icon: 'hoop' },
  murals: { color: '#A06CD5', icon: 'spraycan' },
  flamingos: { color: '#F27FB0', icon: 'flamingo' },
  watches: { color: '#8A919E', icon: 'watch' },
  meditations: { color: '#58B368', icon: 'lotus' },
  magazines: { color: '#5B8DEF', icon: 'magazine' },
  treasure: { color: '#E8B64C', icon: 'chest' },
  'easter-eggs': { color: '#A8D94A', icon: 'egg' },
  bottles: { color: '#4AD0D8', icon: 'bottle' },
  underwater: { color: '#2E6FB0', icon: 'fish' },
  vehicles: { color: '#E5484D', icon: 'car' },
  breakable: { color: '#E07A5F', icon: 'home' },
  gyms: { color: '#ff8a5c', icon: 'gym' },
  equipment: { color: '#7ddb8a', icon: 'kettlebell' },
  weapons: { color: '#c9a9ef', icon: 'pistol' },
  // v0.33.6 — the 21 shop kinds, re-skinned from the shops lane's
  // Lucide glyphs onto the bespoke set (the merge this table was
  // waiting for): every kind keeps its shops-lane colour; the glyph
  // is now the literal bespoke drawing — shirt, scissors, shoe,
  // brush, cloche (`food`), pizza, martini (`bar`), disc
  // (`nightclub`), storefront (`store`), wine, TV, book (drawn new
  // in v0.33.6 — the set had no book), fuel pump, wrench, spray gun
  // (`spraygun`, drawn new — Pay 'n' Spray is NOT the vehicles car),
  // sparkles, key, pawn three-balls (`pawn`), arcade joystick
  // (`arcade`), target (the 8-ball), flag. No two kinds share a
  // glyph and no two share a colour — the pair rule is gone, the
  // stricter rule holds across all 42 kinds.
  clothes: { color: '#E11D48', icon: 'shirt' },
  'hair-salon': { color: '#C026D3', icon: 'scissors' },
  'shoe-shop': { color: '#EA580C', icon: 'shoe' },
  tattoo: { color: '#1F2937', icon: 'brush' },
  restaurant: { color: '#DC2626', icon: 'food' },
  'street-food': { color: '#F59E0B', icon: 'pizza' },
  bar: { color: '#7E22CE', icon: 'bar' },
  nightclub: { color: '#EC4899', icon: 'nightclub' },
  'convenience-store': { color: '#16A34A', icon: 'store' },
  'liquor-store': { color: '#991B1B', icon: 'wine' },
  electronics: { color: '#2563EB', icon: 'tv' },
  comics: { color: '#D97706', icon: 'book' },
  'gas-station': { color: '#059669', icon: 'fuel' },
  'mod-shop': { color: '#4B5563', icon: 'wrench' },
  'pay-n-spray': { color: '#F97316', icon: 'spraygun' },
  'car-wash': { color: '#38BDF8', icon: 'sparkles' },
  'vehicle-rental': { color: '#0EA5E9', icon: 'key' },
  'pawn-shop': { color: '#84CC16', icon: 'pawn' },
  arcade: { color: '#EAB308', icon: 'arcade' },
  pool: { color: '#14B8A6', icon: 'target' },
  'mini-golf': { color: '#22C55E', icon: 'flag' },
};

/** Every kind id, in KIND_STYLES order — the drawer lists these. */
export const ALL_KIND_IDS: readonly KindId[] = Object.keys(
  KIND_STYLES,
) as KindId[];

export function isKindId(value: string): value is KindId {
  return value in KIND_STYLES;
}

/** The kinds that shrink to coloured dots at island zoom (D-6). */
export const COLLECTIBLE_KIND_IDS: ReadonlySet<CollectibleKindId> = new Set([
  'cards',
  'loot-box',
  'drug-stash',
  'waink',
  'scoop',
  'meteorite',
  'hoops',
  'murals',
  'flamingos',
  'watches',
  'meditations',
  'magazines',
  'treasure',
  'easter-eggs',
  'bottles',
  'underwater',
  'vehicles',
]);

/**
 * v0.33.9 — the drawer's display names. Plain English, the words the
 * user uses: "basketball hoops", "collectable cars", "clothes shop",
 * "shoe shop". One deliberate dodge: the row is "Cards", not
 * "Trading cards" — the step-5 sheet test still asserts the filter
 * surface carries no per-set "Trading cards" rows (sets live in
 * Collections, driven from there), and the drawer has ONE Cards kind
 * row, not eighteen set rows.
 */
export const KIND_LABELS: Record<KindId, string> = {
  cards: 'Cards',
  'loot-box': 'Yellow loot boxes',
  'drug-stash': 'Drug stashes',
  waink: 'WAiNK scans',
  scoop: 'SCOOP containers',
  meteorite: 'Meteorites',
  hoops: 'Basketball hoops',
  murals: 'Murals',
  flamingos: 'Flamingos',
  watches: 'Luxury watches',
  meditations: 'Meditations',
  magazines: 'Magazines',
  treasure: 'Treasure',
  'easter-eggs': 'Easter eggs',
  bottles: 'Bottles',
  underwater: 'Underwater packages',
  vehicles: 'Collectable cars',
  breakable: 'Breakable homes',
  gyms: 'Gyms',
  equipment: 'Workout equipment',
  weapons: 'Gun shops',
  clothes: 'Clothes shops',
  'hair-salon': 'Hair salons',
  'shoe-shop': 'Shoe shops',
  tattoo: 'Tattoo parlours',
  restaurant: 'Restaurants',
  'street-food': 'Street food',
  bar: 'Bars',
  nightclub: 'Nightclubs',
  'convenience-store': 'Convenience stores',
  'liquor-store': 'Liquor stores',
  electronics: 'Electronics',
  comics: 'Comics',
  'gas-station': 'Gas stations',
  'mod-shop': 'Mod shops',
  'pay-n-spray': "Pay 'n' Spray",
  'car-wash': 'Car washes',
  'vehicle-rental': 'Vehicle rentals',
  'pawn-shop': 'Pawn shops',
  arcade: 'Arcades',
  pool: 'Pool tables',
  'mini-golf': 'Mini golf',
};

/** Extra search words per kind — "net" finds hoops, "cars" finds vehicles. */
export const KIND_SEARCH_ALIASES: Partial<Record<KindId, string>> = {
  cards: 'trading card set',
  'loot-box': 'yellow box loot crate',
  'drug-stash': 'weed cocaine cannabis stash',
  waink: 'scan',
  scoop: 'container',
  meteorite: 'meteor rock space',
  hoops: 'nets net basketball',
  murals: 'mural art spray',
  flamingos: 'cocaine flamingo',
  watches: 'watch luxury',
  meditations: 'meditation zen',
  magazines: 'magazine',
  treasure: 'chest gold',
  'easter-eggs': 'eggs',
  bottles: 'bottle',
  underwater: 'dive sea package',
  vehicles: 'cars car rare',
  breakable: 'rob house home break-in',
  gyms: 'gym member club',
  equipment: 'workout dumbbell bench',
  weapons: 'ammu-nation guns pistol',
  clothes: 'clothing fashion',
  'hair-salon': 'barber haircut',
  'shoe-shop': 'shoes sneakers trainers',
  tattoo: 'tattoos ink',
  restaurant: 'food eat dinner',
  'street-food': 'food vendor vendors',
  bar: 'drinks pub',
  nightclub: 'club dance strip',
  'convenience-store': 'supermarket shop groceries',
  'liquor-store': 'alcohol off licence',
  electronics: 'tv gadgets',
  comics: 'comic book',
  'gas-station': 'petrol fuel',
  'mod-shop': 'mods tuning',
  'pay-n-spray': 'spray paint respray',
  'car-wash': 'wash',
  'vehicle-rental': 'hire rent',
  'pawn-shop': 'pawn jewelry jewellery',
  arcade: 'games cabinets',
  pool: 'snooker billiards 8-ball',
  'mini-golf': 'crazy golf putt',
};

/**
 * Does a kind match the drawer search? Label, id and aliases,
 * case-insensitive, every word must hit somewhere. "shoe" finds the
 * shoe shop, "net" finds the hoops, "cars" finds the vehicles.
 */
export function kindMatchesQuery(kind: KindId, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack =
    `${KIND_LABELS[kind]} ${kind} ${KIND_SEARCH_ALIASES[kind] ?? ''}`.toLowerCase();
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

/** The drawer's sections — every kind exactly once, individually toggleable. */
export const KIND_SECTIONS: {
  id: 'collectibles' | 'shops' | 'places';
  label: string;
  kinds: readonly KindId[];
}[] = [
  {
    id: 'collectibles',
    label: 'Collectibles',
    kinds: [
      'cards',
      'loot-box',
      'drug-stash',
      'waink',
      'scoop',
      'meteorite',
      'hoops',
      'murals',
      'flamingos',
      'watches',
      'meditations',
      'magazines',
      'treasure',
      'easter-eggs',
      'bottles',
      'underwater',
      'vehicles',
    ],
  },
  {
    id: 'shops',
    label: 'Shops',
    kinds: [
      'clothes',
      'hair-salon',
      'shoe-shop',
      'tattoo',
      'restaurant',
      'street-food',
      'bar',
      'nightclub',
      'convenience-store',
      'liquor-store',
      'electronics',
      'comics',
      'gas-station',
      'mod-shop',
      'pay-n-spray',
      'car-wash',
      'vehicle-rental',
      'pawn-shop',
      'arcade',
      'pool',
      'mini-golf',
    ],
  },
  {
    id: 'places',
    label: 'Places & activities',
    kinds: ['breakable', 'gyms', 'equipment', 'weapons'],
  },
];

/**
 * The kind of one place, or null when no D-2 kind claims it (interiors,
 * community places and the rest keep their tag-resolved glyph and layer
 * colour; shops resolve by kind tag / GTADB shop tag — see below).
 * Personal markers are never kinded: a marker's own colour/icon is the
 * player's choice. `loot-collectibles` is the one multi-kind layer — its
 * items split by their own tags, derived from the data model, never
 * guessed:
 * - `meditation` → meditations, `magazine` → magazines,
 *   `watch` → watches, `trading-card` → cards;
 * - `scan` (the Wonder Whale sculpture scan) → WAiNK: it is a phone
 *   scan of a sculpture, the same interaction as a WAiNK spot, and
 *   the D-2 table has no separate scan kind. If a scan kind is ever
 *   added, this line moves to it.
 * - v0.33.3: the fbrito collectibles import pins every kind through
 *   this layer with its own singular tag — `hoop` → hoops,
 *   `vehicle` → vehicles, `flamingo` → flamingos,
 *   `loot-box` → loot-box, `drug-stash` → drug-stash,
 *   `waink` → waink, `meteorite` → meteorite, `treasure` → treasure,
 *   `mural` → murals, `bottle` → bottles, `scoop` → scoop,
 *   `easter-egg` → easter-eggs, `underwater` → underwater.
 */
export function kindForPlace(
  place: Pick<Place, 'tags' | 'layerId'> & { kind?: string },
): KindId | null {
  if (place.layerId === 'my-markers') return null;
  if (place.layerId.startsWith('cards:')) return 'cards';
  if (place.layerId === 'loot-collectibles') {
    if (place.tags.includes('meditation')) return 'meditations';
    if (place.tags.includes('magazine')) return 'magazines';
    if (place.tags.includes('watch')) return 'watches';
    if (place.tags.includes('trading-card')) return 'cards';
    if (place.tags.includes('scan')) return 'waink';
    if (place.tags.includes('hoop')) return 'hoops';
    if (place.tags.includes('vehicle')) return 'vehicles';
    if (place.tags.includes('flamingo')) return 'flamingos';
    if (place.tags.includes('loot-box')) return 'loot-box';
    if (place.tags.includes('drug-stash')) return 'drug-stash';
    if (place.tags.includes('waink')) return 'waink';
    if (place.tags.includes('meteorite')) return 'meteorite';
    if (place.tags.includes('treasure')) return 'treasure';
    if (place.tags.includes('mural')) return 'murals';
    if (place.tags.includes('bottle')) return 'bottles';
    if (place.tags.includes('scoop')) return 'scoop';
    if (place.tags.includes('easter-egg')) return 'easter-eggs';
    if (place.tags.includes('underwater')) return 'underwater';
    return null;
  }
  if (place.layerId === 'breakable') return 'breakable';
  if (place.layerId === 'gyms') return 'gyms';
  if (place.layerId === 'equipment') return 'equipment';
  if (place.layerId === 'shops-weapons') return 'weapons';
  // v0.33.5: the four shops-* layers + shops-pawn + activities-arcade
  // resolve by their own singular kind tag first (the fbrito import
  // pins every kind through its layer with its own tag — 'clothes',
  // 'hair-salon', 'pawn-shop', 'arcade' …), then by the GTADB shop tag
  // so a GTADB clothes shop gets the same clothes icon as an fbrito
  // one. A 'retail'-only pin has no specific kind and keeps the layer
  // glyph. Shop kinds are never collectibles, so they never shrink to
  // dots (pinFormForPlace).
  // v0.33.5 fix (demo, 2026-11-30): 'lootable' joins the same branch.
  // Lootable IS shops — the enterable ones (44 GTADB places). Before
  // this, every lootable shop wore the same lootable red (#ff5c5c) and
  // only the glyph said what it was, so a gas station and a restaurant
  // read identically at a glance — the "icons are very generic"
  // complaint in miniature. The 27 lootable places with a shop tag now
  // wear their kind colour; the 16 'retail'-only ones and the pharmacy
  // keep the layer red, honestly unspecified.
  if (
    place.layerId === 'shops-style' ||
    place.layerId === 'shops-food' ||
    place.layerId === 'shops-vehicles' ||
    place.layerId === 'shops-pawn' ||
    place.layerId === 'activities-arcade' ||
    place.layerId === 'lootable'
  ) {
    const SHOP_KINDS: ShopKindId[] = [
      'clothes', 'hair-salon', 'shoe-shop', 'tattoo', 'restaurant',
      'street-food', 'bar', 'nightclub', 'convenience-store',
      'liquor-store', 'electronics', 'comics', 'gas-station', 'mod-shop',
      'pay-n-spray', 'car-wash', 'vehicle-rental', 'pawn-shop', 'arcade',
      'pool', 'mini-golf',
    ];
    for (const kind of SHOP_KINDS) if (place.tags.includes(kind)) return kind;
    const GTADB_TAG_KIND: [string, ShopKindId][] = [
      ['#clothes', 'clothes'],
      ['#hair', 'hair-salon'],
      ['#shoes', 'shoe-shop'],
      ['#tattoos', 'tattoo'],
      ['#gas', 'gas-station'],
      ['#food', 'restaurant'],
      ['restaurant', 'restaurant'],
      ['#fastfood', 'restaurant'],
      ['#bar', 'bar'],
      ['#nightclub', 'nightclub'],
      ['#stripclub', 'nightclub'],
      ['#supermarket', 'convenience-store'],
      ['supermarket', 'convenience-store'],
      ['#liquor', 'liquor-store'],
      ['#electronics', 'electronics'],
      ['#modshop', 'mod-shop'],
      ["#pay'n'spray", 'pay-n-spray'],
      ['#carwash', 'car-wash'],
      ['#bikeshop', 'vehicle-rental'],
      ['#rental', 'vehicle-rental'],
      ['#fence', 'pawn-shop'],
      ['#vendor', 'street-food'],
      ['fastfood', 'restaurant'],
    ];
    for (const [tag, kind] of GTADB_TAG_KIND) {
      if (place.tags.includes(tag)) return kind;
    }
    return null;
  }
  return null;
}

/**
 * v0.33.9 — the layers a kind toggle turns on. Single-kind layers map
 * 1:1; the multi-kind layers map to their layer + the kind filter does
 * the narrowing (visibility.ts). 'cards' turns on every cards:* set
 * layer AND loot-collectibles (the 3 Loot Map guide cards live there —
 * the same pair the old Collectibles chip turned on). Every shop kind
 * also turns on 'lootable': the 27 lootable shops with a shop tag are
 * shops of that kind too, and the kind filter hides the rest of the
 * layer. Turning a kind off turns its layers off only when no other
 * enabled kind still needs them (the store owns that accounting).
 */
const KIND_STATIC_LAYER_IDS: Record<Exclude<KindId, 'cards'>, string[]> = {
  'loot-box': ['loot-collectibles'],
  'drug-stash': ['loot-collectibles'],
  waink: ['loot-collectibles'],
  scoop: ['loot-collectibles'],
  meteorite: ['loot-collectibles'],
  hoops: ['loot-collectibles'],
  murals: ['loot-collectibles'],
  flamingos: ['loot-collectibles'],
  watches: ['loot-collectibles'],
  meditations: ['loot-collectibles'],
  magazines: ['loot-collectibles'],
  treasure: ['loot-collectibles'],
  'easter-eggs': ['loot-collectibles'],
  bottles: ['loot-collectibles'],
  underwater: ['loot-collectibles'],
  vehicles: ['loot-collectibles'],
  breakable: ['breakable'],
  gyms: ['gyms'],
  equipment: ['equipment'],
  weapons: ['shops-weapons'],
  clothes: ['shops-style', 'lootable'],
  'hair-salon': ['shops-style', 'lootable'],
  'shoe-shop': ['shops-style', 'lootable'],
  tattoo: ['shops-style', 'lootable'],
  restaurant: ['shops-food', 'lootable'],
  'street-food': ['shops-food', 'lootable'],
  bar: ['shops-food', 'lootable'],
  nightclub: ['shops-food', 'lootable'],
  'convenience-store': ['shops-food', 'lootable'],
  'liquor-store': ['shops-food', 'lootable'],
  electronics: ['shops-food', 'lootable'],
  comics: ['shops-food', 'lootable'],
  'gas-station': ['shops-vehicles', 'lootable'],
  'mod-shop': ['shops-vehicles', 'lootable'],
  'pay-n-spray': ['shops-vehicles', 'lootable'],
  'car-wash': ['shops-vehicles', 'lootable'],
  'vehicle-rental': ['shops-vehicles', 'lootable'],
  'pawn-shop': ['shops-pawn', 'lootable'],
  arcade: ['activities-arcade', 'lootable'],
  pool: ['activities-arcade', 'lootable'],
  'mini-golf': ['activities-arcade', 'lootable'],
};

export function kindLayerIds(
  kind: KindId,
  layers: readonly LayerDefinition[],
): string[] {
  if (kind === 'cards') {
    return [
      ...layers.filter((layer) => layer.id.startsWith('cards:')).map((layer) => layer.id),
      'loot-collectibles',
    ];
  }
  return [...KIND_STATIC_LAYER_IDS[kind]];
}

/**
 * The layers the kind filter narrows. A place in one of these layers
 * shows only when its kind is enabled (while the filter is active);
 * a place with no kind in one of these layers is hidden too — it
 * cannot be said to be one of the requested kinds. Places in every
 * other layer (regions, community, interiors, bank jobs, gang ops,
 * unverified) follow layer visibility alone — the filter never
 * touches them, so turning on Interiors while hoops are filtered
 * still shows the interiors.
 */
const KIND_MANAGED_LAYER_IDS: ReadonlySet<string> = new Set([
  'loot-collectibles',
  'shops-style',
  'shops-food',
  'shops-vehicles',
  'shops-pawn',
  'activities-arcade',
  'lootable',
  'breakable',
  'gyms',
  'equipment',
  'shops-weapons',
]);

export function isKindManagedLayer(layerId: string): boolean {
  return layerId.startsWith('cards:') || KIND_MANAGED_LAYER_IDS.has(layerId);
}

/** Per-kind pin counts over a place list — catalogue metadata, never locations. */
export function kindCounts(
  places: readonly Pick<Place, 'tags' | 'layerId'>[],
): Map<KindId, number> {
  const counts = new Map<KindId, number>();
  for (const place of places) {
    const kind = kindForPlace(place);
    if (kind) counts.set(kind, (counts.get(kind) ?? 0) + 1);
  }
  return counts;
}

/**
 * Is one kind showing right now? With a kind filter active, the
 * answer is the filter; without one, the answer is its layers —
 * every layer the kind rides on must be on. (A half-on kind, e.g.
 * one cards:* set layer on, reads off — tapping it turns the whole
 * kind on.)
 */
export function isKindOn(
  kind: KindId,
  layers: readonly LayerDefinition[],
  visibleKinds: readonly KindId[] | null,
): boolean {
  if (visibleKinds !== null) return visibleKinds.includes(kind);
  const ids = kindLayerIds(kind, layers);
  return (
    ids.length > 0 &&
    ids.every((id) => layers.some((layer) => layer.id === id && layer.visible))
  );
}

/**
 * The trigger badge: how many filters are active right now. With a
 * kind filter active it is the enabled kinds + the visible unkinded
 * layers; without one it is the visible public layers. My markers
 * never count — they are always on, never a filter.
 */
export function activeFilterCount(
  layers: readonly LayerDefinition[],
  visibleKinds: readonly KindId[] | null,
): number {
  const publicVisible = layers.filter(
    (layer) => layer.visible && layer.id !== 'my-markers',
  );
  if (visibleKinds === null) return publicVisible.length;
  const unkindedVisible = publicVisible.filter(
    (layer) => !isKindManagedLayer(layer.id),
  ).length;
  return visibleKinds.length + unkindedVisible;
}
