import type { Filters, LayerDefinition } from '../../domain/types';
import { migrateLegacyCategory } from '../../domain/types';
import { isKindId } from './kinds';

/**
 * Map-view persistence (v0.16.0: clean launch).
 *
 * Layer choices are saved on this device in localStorage — but they are
 * NOT re-applied on the next launch. v0.15.0 restored them, so a saved
 * "Show everything" reopened as a wall of pink clusters with a "27"
 * badge — the exact screenshot the user sent back. The map always opens
 * clean (zero public pins); the saved layers are offered back in one
 * tap on the empty-map prompt ("Restore my last layers"). The camera
 * (position + zoom) still resumes — that is the map, not the spoilers.
 * My markers are always on regardless.
 *
 * This is separate from the IndexedDB user data (markers, notes, found
 * places): it is view state, not user data, and localStorage is the right
 * size for it. One versioned key, validated on read — a corrupt or
 * foreign value falls back to the blank first launch, never a crash.
 */

export const MAP_VIEW_STORAGE_KEY = 'leonida-map-view-v1';

export interface SavedMapView {
  visibleLayerIds: string[];
  /** v0.33.9 — the drawer's kind filter, recorded like the layers.
   * Written on change, validated on read, NOT re-applied on launch:
   * the clean-launch rule opens every public layer off, so the
   * filter is null at mount. Null = no filter was active. Optional:
   * saved views written before v0.33.9 have no such field. */
  visibleKindIds?: string[] | null;
  countyId: string | null;
  area: string | null;
  hideFound: boolean;
  remainingOnly: boolean;
  favoritesOnly: boolean;
  evidence: Filters['evidence'];
  category: Filters['category'];
  enterableOnly: boolean;
  lootableOnly: boolean;
  interiorHouseOnly: boolean;
  venueType: Filters['venueType'];
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function browserStorage(): StorageLike | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  return window.localStorage;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function loadSavedMapView(
  storage: StorageLike | null = browserStorage(),
): SavedMapView | null {
  try {
    const raw = storage?.getItem(MAP_VIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const value = parsed as Partial<SavedMapView>;
    if (!isStringArray(value.visibleLayerIds)) return null;
    return {
      // Layer renames: 'gyms-outdoor' became 'equipment' when Gyms and
      // Workout equipment were split (v0.10.0); 'personal' became
      // 'my-markers' when the layer stopped borrowing the game's
      // Personal name (v0.21.0). Old saved views still open with the
      // same layer on. 'shops' split four ways in v0.21.0 (Weapons /
      // Style / Food & Drink / Vehicles) — an old saved 'shops' id
      // opens as Food & Drink, where most of the old shops were.
      visibleLayerIds: value.visibleLayerIds.map((id) =>
        id === 'gyms-outdoor'
          ? 'equipment'
          : id === 'personal'
            ? 'my-markers'
            : id === 'shops'
              ? 'shops-food'
              : id,
      ),
      visibleKindIds: isStringArray(value.visibleKindIds)
        ? value.visibleKindIds.filter((id) => isKindId(id))
        : null,
      countyId: typeof value.countyId === 'string' ? value.countyId : null,
      area: typeof value.area === 'string' ? value.area : null,
      hideFound: value.hideFound === true,
      remainingOnly: value.remainingOnly === true,
      favoritesOnly: value.favoritesOnly === true,
      evidence:
        value.evidence === 'approximate' || value.evidence === 'uncertain'
          ? value.evidence
          : 'all',
      // Categories were rebuilt on the game's Map Index in v0.21.0 —
      // pre-rebuild values (region / landmark / nature / transport /
      // business / personal) migrate, anything else falls back to all.
      category: migrateLegacyCategory(value.category),
      enterableOnly: value.enterableOnly === true,
      lootableOnly: value.lootableOnly === true,
      interiorHouseOnly: value.interiorHouseOnly === true,
      venueType:
        value.venueType === 'house' ||
        value.venueType === 'apartment' ||
        value.venueType === 'trailer' ||
        value.venueType === 'shop' ||
        value.venueType === 'bar' ||
        value.venueType === 'gym' ||
        value.venueType === 'other'
          ? value.venueType
          : 'all',
    };
  } catch {
    return null;
  }
}

export function saveMapView(
  view: SavedMapView,
  storage: StorageLike | null = browserStorage(),
): void {
  try {
    storage?.setItem(MAP_VIEW_STORAGE_KEY, JSON.stringify(view));
  } catch {
    // Storage unavailable — the view just does not persist this time.
  }
}

export function mapViewFromState(
  visibleLayerIds: string[],
  filters: Filters,
  visibleKindIds: string[] | null = null,
): SavedMapView {
  return {
    visibleLayerIds,
    visibleKindIds,
    countyId: filters.countyId,
    area: filters.area,
    hideFound: filters.hideFound,
    remainingOnly: filters.remainingOnly,
    favoritesOnly: filters.favoritesOnly,
    evidence: filters.evidence,
    category: filters.category,
    enterableOnly: filters.enterableOnly,
    lootableOnly: filters.lootableOnly,
    interiorHouseOnly: filters.interiorHouseOnly,
    venueType: filters.venueType,
  };
}

/**
 * v0.16.0 clean launch: the saved view is an OFFER, never a restore.
 * The app opens with every public layer off; the empty-map prompt may
 * offer these ids back in one tap ("Restore my last layers"). 'my-markers'
 * is excluded — My markers are always on anyway, they are not an offer.
 */
export function savedLayersOffer(saved: SavedMapView | null): string[] {
  if (!saved) return [];
  return saved.visibleLayerIds.filter((id) => id !== 'my-markers');
}

/**
 * Launch layers (v0.32 gang-op follow-up): the clean launch above
 * applies to PUBLIC layers only. 'my-markers' is the player's own
 * preference, not a spoiler — an explicit OFF must survive a reload.
 * Before this, App's mount effect reset every layer to the registry
 * defaults on every launch, so my-markers silently came back on after
 * the player had switched it off (verified by probe: switch all off,
 * Ask + Find, re-read in-session — still off; reload — checked again,
 * and the persist effect then overwrote the saved view with the
 * default, destroying the OFF choice). Public layers still always
 * open off, whatever the saved view lists — only my-markers is read
 * back. No saved view (fresh player) keeps the default ON.
 */
export function layersForLaunch(
  layers: readonly LayerDefinition[],
  saved: SavedMapView | null,
): LayerDefinition[] {
  if (!saved) return [...layers];
  const visible = new Set(saved.visibleLayerIds);
  return layers.map((layer) =>
    layer.id === 'my-markers'
      ? { ...layer, visible: visible.has('my-markers') }
      : layer,
  );
}
