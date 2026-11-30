import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Place } from '../../domain/types';
import { effectiveAiCategory, type AiCategoryId, type AiCategoryRecord } from '../categorise/categories';
import {
  VicewireIcons,
  type VicewireIconComponent,
  type VicewireIconKey,
} from './vicewire-icons';

/**
 * The icon system — one designed set for the whole atlas.
 *
 * PROVENANCE (no invented logos, no scraped closed-site assets):
 * - The GTADB snapshot the app ships (`gtadb-landmarks-2e9e194.json`)
 *   carries NO icon or blip field at all — only `tags` and a `color`.
 *   There is no authentic per-place blip asset in the data to reuse.
 * - So the pins follow the form of the game's own map legend: a GTA
 *   V / VI blip is a white pictogram inside a coloured roundel. The
 *   pictogram for a place comes from its GTADB tags (the game's own
 *   category vocabulary — #gas, #guns, #supermarket, residential …),
 *   and the roundel colour is the layer colour the app already used.
 * - The pictograms themselves are one consistent hand-drawn set
 *   (src/features/map/vicewire-icons.tsx, v0.33.6): bespoke SVG,
 *   24×24 grid, 2px stroke, round caps/joins, literal to each kind —
 *   a real car silhouette for vehicles, a backboard + rim + ball for
 *   hoops, a flamingo for flamingos, an open loot box for loot
 *   boxes, a pill for drug stashes, a trading card for cards. The
 *   old set was Lucide glyphs (LifeBuoy standing in for a car,
 *   Volleyball for a hoop, a plain gem for cards) and read generic.
 *   Same stroke, same weight, everywhere — map pins, chips, layer
 *   rows, detail sheets, search results, Ask answers and AI-suggested
 *   types. The svg root keeps the `lucide lucide-<glyph>` class so
 *   probes keep reading glyph names off the markup.
 * - Named in-game brands (Ammu-Nation, Pay 'n' Spray …) have NO logo
 *   drawn for them: no brand mark is invented. The brand reads from
 *   the place's own name, and the pin carries the category glyph
 *   (Pistol for a gun shop, Car for Pay 'n' Spray). If Rockstar /
 *   GTADB ever ship real brand blips, they slot into `iconKeyForPlace`
 *   without touching the callers.
 * - A place with no recognisable tag never falls back to a coloured
 *   dot: it gets the layer's glyph (DoorOpen for an enterable building,
 *   CircleQuestionMark for an unverified place, MapPin otherwise).
 */

/** One key per glyph in the bespoke set (vicewire-icons.tsx). */
export type IconKey = VicewireIconKey;

export const ICON_COMPONENTS: Record<IconKey, VicewireIconComponent> =
  VicewireIcons;

/**
 * v0.33 D-2 — one distinct icon per kind: colour + glyph, gtatown-style.
 * Colour codes by KIND (type), never by set or tier — all 18 card sets
 * share one light-blue card pin; tier is text in the name only (no tier
 * filter). No two kinds share a glyph AND a colour (enforced by test);
 * v0.33.6: no two kinds share a glyph at all, and no two share a
 * colour either — loot boxes (yellow open box) and SCOOP containers
 * (teal container) no longer share a glyph, and murals (purple spray
 * can) and flamingos (pink flamingo) no longer share a colour.
 * Colour is the first read, glyph the second; the pair is unique
 * per kind. The KIND colour wins over the layer colour for the kinds
 * below (see pinStyleForPlace); existing shop / gym / interior layer
 * colours stay, and the weapons / gyms / interiors / breakable rows
 * below repeat those layer colours so the table is the single source
 * of truth.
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
 * Glyphs are all bespoke SVG (same stroke/weight as the rest of the
 * set).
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
 * Zoom bands for the dot rules (D-6) — the same thresholds the map
 * already uses: hero mode (island) is zoom <= -2.5 (MapView), and
 * street zoom — where every place gets its label back — is zoom >= 0.5
 * (MapView label rule). Collectible kinds are dots at/below -2.5 and
 * full pins above it; plain residential is a dot at every zoom
 * (v0.33.1: the house glyph belongs to breakable houses only).
 */
export const ISLAND_DOT_ZOOM_MAX = -2.5;

/**
 * v0.33.8 declutter: the compact-pin band — above island zoom and
 * below street zoom, pin faces shrink to compact roundels instead
 * of the full teardrop. The teardrop's rotated box is ~45px on a
 * 32px face, and that is what piles up at his framing (23
 * overlapping face pairs at zoom -0.5, all on). A 24px roundel is
 * ~26px on screen; cards stay 32px and paint on top (MapView
 * z-order), so the checklist reads first. Full teardrops return
 * at street zoom; hero zoom and dots are untouched. The band is
 * exclusive at both ends: -2.5 is hero zoom, 0.5 is street zoom.
 */
export const COMPACT_PIN_ZOOM_MAX = 0.5;

export function isCompactPinZoom(zoom: number): boolean {
  return zoom > ISLAND_DOT_ZOOM_MAX && zoom < COMPACT_PIN_ZOOM_MAX;
}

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
 * Plain residential (D-2): a house with no opportunity — residential
 * tag, not enterable, not in the Breakable homes layer. An enterable
 * residential place is breakable, never plain; a typed "?" whose index
 * category is `house` is plain too, including the tagless Capri houses
 * (their tags cannot say residential, the index job can).
 */
export function isPlainResidential(
  place: Pick<Place, 'tags' | 'layerId'>,
  aiRecord?: AiCategoryRecord | null,
): boolean {
  if (place.layerId === 'breakable') return false;
  if (place.tags.includes('enterable')) return false;
  if (place.tags.includes('residential')) return true;
  return effectiveAiCategory(aiRecord) === 'house';
}

/**
 * Dot or full pin for one place at one zoom (D-2 + D-6 + v0.33.1).
 * A pin's glyph must say what it IS. v0.33.1 (user verdict 2026-11-28
 * 22:42 — "our icons are still super ambiguous"): plain residential
 * gets NO full pin at any zoom — a quiet dot only. The house glyph
 * belongs to breakable houses only; promoting plain houses to full
 * pins at street zoom is what let house-glyph clusters + count
 * badges made of nothing but houses dominate his island view.
 * Collectible kinds shrink to coloured dots at island zoom, full
 * pins by district zoom. Everything else is always a full pin
 * (breakable houses keep the `home` glyph: a breakable house IS a
 * house).
 */
export function pinFormForPlace(
  place: Pick<Place, 'tags' | 'layerId'>,
  zoom: number,
  aiRecord?: AiCategoryRecord | null,
): 'dot' | 'pin' {
  if (isPlainResidential(place, aiRecord)) {
    return 'dot';
  }
  const kind = kindForPlace(place);
  if (kind && COLLECTIBLE_KIND_IDS.has(kind as CollectibleKindId)) {
    return zoom <= ISLAND_DOT_ZOOM_MAX ? 'dot' : 'pin';
  }
  return 'pin';
}

/**
 * A place's own colour tag (`color:#…`), carried by personal markers
 * (the player's chosen colour) — v0.33: moved here from marker-icon.ts
 * so the kind system stays Leaflet-free and node-testable. marker-icon
 * re-exports it; GTADB catalogue places carry no `color:` tag, so this
 * only ever fires for personal markers.
 */
export function markerColor(place: Pick<Place, 'tags'>): string | undefined {
  const tag = place.tags.find((tag) => tag.startsWith('color:'));
  return tag?.slice('color:'.length);
}

/**
 * The pin's colour + glyph for one place (D-2). The KIND colour wins
 * over the layer colour for kinded places — the layer row in the
 * filter sheet shows the same kind colour+glyph, so the sheet is the
 * legend. Otherwise the place keeps its own colour tag (personal
 * markers) or its layer colour, and its AI-resolved or tag-resolved
 * glyph. A found pin keeps this colour and gains a tick badge
 * (marker-icon.ts) — the style never changes with found state.
 */
export function pinStyleForPlace(
  place: Pick<Place, 'tags' | 'layerId' | 'evidence'> & {
    icon?: string;
    kind?: string;
  },
  layer: { style: { color: string } } | undefined,
  aiIcon: IconKey | null,
): { color: string; icon: IconKey } {
  const kind = kindForPlace(place);
  if (kind) return KIND_STYLES[kind];
  return {
    color: markerColor(place) ?? layer?.style.color ?? '#e8823a',
    icon: aiIcon ?? iconKeyForPlace(place),
  };
}

/** The glyph for one icon key, as a React component (chips, rows, sheets). */
export function PlaceIcon({
  icon,
  size = 16,
  className,
}: {
  icon: IconKey;
  size?: number;
  className?: string;
}) {
  const Icon = ICON_COMPONENTS[icon] as ComponentType<{
    size?: number | string;
    className?: string;
    strokeWidth?: number | string;
  }>;
  return <Icon size={size} className={className} strokeWidth={2} />;
}

/** The glyph for one icon key, as an SVG string (Leaflet divIcon pins). */
const svgCache = new Map<string, string>();
export function placeIconSvg(icon: IconKey, size = 17): string {
  const cacheKey = `${icon}:${size}`;
  const cached = svgCache.get(cacheKey);
  if (cached) return cached;
  const Icon = ICON_COMPONENTS[icon] as ComponentType<{
    size?: number | string;
    strokeWidth?: number | string;
    color?: string;
  }>;
  const markup = renderToStaticMarkup(
    <Icon size={size} strokeWidth={2.1} color="#fff" />,
  );
  svgCache.set(cacheKey, markup);
  return markup;
}

/**
 * GTADB tag → glyph. Ordered most specific first: a `#gas` place is a
 * petrol station even though it is also `retail`; a `#guns` place is a
 * gun shop even though it is also enterable. Tags not listed here fall
 * through to the layer default — never to a dot.
 */
const TAG_ICONS: Record<string, IconKey> = {
  '#gas': 'fuel',
  '#supermarket': 'cart',
  '#clothes': 'shirt',
  '#shoes': 'shoe',
  '#hair': 'scissors',
  '#guns': 'pistol',
  '#food': 'food',
  '#fastfood': 'pizza',
  '#vendor': 'store',
  '#electronics': 'tv',
  '#tattoos': 'brush',
  '#bar': 'bar',
  '#drinks': 'wine',
  '#liquor': 'wine',
  '#stripclub': 'sparkles',
  '#nightclub': 'nightclub',
  '#modshop': 'wrench',
  "#pay'n'spray": 'car',
  '#carwash': 'car',
  '#bikeshop': 'bike',
  '#pharmacy': 'pill',
  '#marina': 'anchor',
  '#police': 'shield',
  '#hospital': 'cross',
  '#tennis': 'trophy',
  '#metromover': 'train',
  '#metro': 'train',
  '#racetrack': 'flag',
  '#cinema': 'cinema',
  '#airport': 'plane',
  '#bus': 'bus',
  '#train': 'train',
  '#blimp': 'navigation',
  '#airbase': 'plane',
  '#ferriswheel': 'ferris',
  '#jail': 'lock',
  gym: 'gym',
  fitness: 'gym',
  workout: 'kettlebell',
  equipment: 'kettlebell',
  strength: 'gym',
  breakable: 'home',
  residential: 'home',
  hotel: 'bed',
  retail: 'store',
  restaurant: 'food',
  transportation: 'bus',
  industrial: 'factory',
  natural: 'tree',
  leisure: 'palmtree',
  government: 'landmark',
  office: 'building',
  service: 'wrench',
  utilities: 'zap',
  construction: 'hardhat',
  landmark: 'landmark',
  events: 'flag',
  public: 'users',
  agriculture: 'tree',
  'point-of-interest': 'pin',
  closed: 'lock',
  safehouse: 'key',
  supermarket: 'cart',
  bank: 'bank',
  pawn: 'pawn',
  arcade: 'arcade',
};

/** AI-suggested type → glyph (same set, so a categorised "?" reads true). */
export function iconKeyForAiCategory(
  category: AiCategoryId,
  shopType?: string,
): IconKey {
  if (category === 'shop' && shopType) {
    const byShopType: Record<string, IconKey> = {
      supermarket: 'cart',
      gas: 'fuel',
      petrol: 'fuel',
      food: 'food',
      restaurant: 'food',
      bar: 'bar',
      liquor: 'wine',
      pharmacy: 'pill',
      clothes: 'shirt',
      shoes: 'shoe',
      electronics: 'tv',
      hair: 'scissors',
      bank: 'bank',
      pawn: 'pawn',
      arcade: 'arcade',
    };
    const hit = byShopType[shopType.trim().toLowerCase()];
    if (hit) return hit;
    return 'store';
  }
  const map: Record<AiCategoryId, IconKey> = {
    gym: 'gym',
    house: 'home',
    shop: 'store',
    restaurant: 'food',
    bar: 'bar',
    petrol: 'fuel',
    services: 'wrench',
    leisure: 'palmtree',
    transport: 'bus',
    landmark: 'landmark',
    other: 'pin',
  };
  return map[category];
}

/** Layer → glyph, for layer rows and overlay chips. */
export function iconKeyForLayer(layerId: string): IconKey {
  if (layerId.startsWith('cards:')) return 'card';
  const map: Record<string, IconKey> = {
    regions: 'pin',
    community: 'pin',
    interiors: 'door',
    'shops-weapons': 'pistol',
    'shops-style': 'shirt',
    'shops-food': 'food',
    'shops-vehicles': 'car',
    'gang-op': 'crown',
    lootable: 'dollarsign',
    'loot-heists': 'banknote',
    // v0.33 D-2: loot-collectibles is the one MULTI-kind layer
    // (meditations, magazines, watches, cards, one scan) — no single
    // kind glyph can stand for it, so the row keeps the layer mark
    // (teal sparkles) while each pin carries its own kind colour +
    // glyph. Single-kind layers show their kind glyph here, so the
    // sheet is the legend for those.
    'loot-collectibles': 'sparkles',
    gyms: 'gym',
    equipment: 'kettlebell',
    uncertain: 'question',
    'my-markers': 'star',
  };
  return map[layerId] ?? 'pin';
}

/**
 * The glyph for one place. Priority: the AI-suggested type (when the
 * user has one and it counts — a categorised "?" shows its type, not
 * a "?"), then the D-2 kind (a kinded place wears its kind glyph),
 * then the most specific GTADB tag, then "enterable" alone, then the
 * layer glyph. Personal markers keep their own star/flag/pin
 * (a workout spot is always a dumbbell).
 */
export function iconKeyForPlace(
  place: Pick<Place, 'tags' | 'layerId' | 'evidence'> & {
    icon?: string;
    kind?: string;
  },
  aiCategory?: { category: AiCategoryId; shopType?: string } | null,
): IconKey {
  if (aiCategory) return iconKeyForAiCategory(aiCategory.category, aiCategory.shopType);
  if (place.layerId === 'my-markers') {
    if (place.kind === 'workout') return 'gym';
    if (place.kind === 'breakable') return 'home';
    if (place.icon === 'star') return 'star';
    if (place.icon === 'flag') return 'flag';
    return 'pin';
  }
  // v0.33 D-2: a kinded place wears its kind glyph everywhere — map
  // pins, chips, layer rows, detail sheets, search results, Ask
  // answers — so a meditation reads as a lotus in every surface, not
  // just on the map. Kind beats tags: a gyms-layer place tagged
  // 'workout' is a member gym (gym), not equipment (kettlebell); a
  // breakable house keeps `home` in its breakable colour.
  const kind = kindForPlace(place);
  if (kind) return KIND_STYLES[kind].icon;
  for (const tag of place.tags) {
    const hit = TAG_ICONS[tag];
    if (hit) return hit;
  }
  if (place.tags.includes('enterable')) return 'door';
  if (place.layerId === 'uncertain') return 'question';
  return iconKeyForLayer(place.layerId);
}

/** Convenience: resolve the AI record for a place to an icon, or null. */
export function iconKeyForAiRecord(
  record: AiCategoryRecord | undefined | null,
): IconKey | null {
  const category = effectiveAiCategory(record);
  if (!category || !record) return null;
  return iconKeyForAiCategory(
    category,
    record.status === 'corrected' ? record.userShopType : record.shopType,
  );
}
