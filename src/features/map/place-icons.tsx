import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Place } from '../../domain/types';
import { effectiveAiCategory, type AiCategoryId, type AiCategoryRecord } from '../categorise/categories';
import {
  VicewireIcons,
  type VicewireIconComponent,
  type VicewireIconKey,
} from './vicewire-icons';
import {
  COLLECTIBLE_KIND_IDS,
  KIND_STYLES,
  kindForPlace,
  type CollectibleKindId,
} from './kinds';

// The kind table + resolver live in kinds.ts (pure, node-testable —
// the spoiler-visibility rule reads them); re-exported here so every
// existing importer keeps working.
export {
  COLLECTIBLE_KIND_IDS,
  KIND_STYLES,
  kindForPlace,
  type CollectibleKindId,
  type KindId,
  type ShopKindId,
} from './kinds';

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
 *   (src/features/map/vicewire-icons.tsx, v0.33.6, redrawn bold
 *   v0.34.3): bespoke SVG, 24×24 grid, 2.75px stroke, round
 *   caps/joins, literal to each kind — bold filled silhouettes with
 *   pin-colour cut-out details, a real car silhouette for vehicles,
 *   a backboard + rim + ball for hoops, a flamingo for flamingos,
 *   an open loot box for loot boxes, a pill for drug stashes, a
 *   trading card for cards. The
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
  return <Icon size={size} className={className} strokeWidth={2.75} />;
}

/** The glyph for one icon key, as an SVG string (Leaflet divIcon pins). */
const svgCache = new Map<string, string>();
export function placeIconSvg(icon: IconKey, size = 19): string {
  const cacheKey = `${icon}:${size}`;
  const cached = svgCache.get(cacheKey);
  if (cached) return cached;
  const Icon = ICON_COMPONENTS[icon] as ComponentType<{
    size?: number | string;
    strokeWidth?: number | string;
    color?: string;
  }>;
  const markup = renderToStaticMarkup(
    <Icon size={size} strokeWidth={2.75} color="#fff" />,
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
