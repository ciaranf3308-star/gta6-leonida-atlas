import type { LayerDefinition, Place } from '../../domain/types';
import { isKindManagedLayer, kindForPlace, type KindId } from '../map/kinds';

/**
 * Spoiler visibility — the single deterministic source of truth for
 * "what is the user allowed to see right now".
 *
 * THE RULE (user, 2026-11-23, and the v0.30 stabilisation):
 * a public place is visible exactly when ONE of these holds:
 *   1. it is the user's own marker ('my-markers' — never a spoiler), or
 *   2. its layer is turned on by an explicit user action (a Layer
 *      checkbox, a map chip, the first-open picker, "Restore my last
 *      layers", "Show everything" — all one-tap consents), or
 *   3. it is in the current REVEAL set: a place the user asked to see
 *      individually — an Ask answer, a Find result tap, a deep link,
 *      a place card. A reveal shows THAT place only, for now; it never
 *      turns its layer on, so no unrelated marker appears with it.
 *
 * Nothing here depends on a prompt, a default, or a hope. Every
 * surface that shows places — the map pins, the Find list, the Ask
 * answer scope — reads this module. The AI is only ever handed
 * records this module already allowed, and its free text is checked
 * against those records before it is shown (see sanitizeAiNote in
 * features/ask/openai.ts), so a prompt can never leak what the rule
 * did not allow.
 */

/** Ids the user revealed individually (Ask highlights + selected place). */
export type RevealIds = ReadonlySet<string>;

/**
 * The reveal set for one render: the Ask highlights plus the place
 * whose sheet is open. The selected place is itself a reveal — its
 * pin must not vanish while its sheet is open just because its layer
 * is off and the highlights were cleared. And the pin must not vanish
 * when the sheet closes either: App recenters a still-visible
 * deselected place into the visible band (the focus had centred it
 * above the sheet, so it would otherwise sit under the top chrome
 * and the pin clamp would hide it while the highlight is still there).
 */
export function revealSet(
  highlightIds: Iterable<string>,
  selectedId: string | null,
): ReadonlySet<string> {
  const set = new Set(highlightIds);
  if (selectedId) set.add(selectedId);
  return set;
}

/** Layer ids whose toggles are on right now. */
export function visibleLayerIds(layers: readonly LayerDefinition[]): ReadonlySet<string> {
  return new Set(layers.filter((layer) => layer.visible).map((layer) => layer.id));
}

export function isPlaceVisible(
  place: Place,
  layers: readonly LayerDefinition[],
  revealIds: RevealIds = new Set(),
  /**
   * v0.33.9 — the drawer's per-kind filter. Null = no restriction
   * (today's behaviour: layer visibility alone rules). Non-null =
   * only the listed kinds show, and only inside kind-managed layers
   * (loot-collectibles, cards:*, the shops layers, lootable,
   * breakable, gyms, equipment, weapons). A place with no kind in a
   * kind-managed layer is hidden while the filter is active — it
   * cannot be said to be one of the requested kinds. Places in every
   * other layer (regions, community, interiors, bank jobs, gang ops,
   * unverified) follow layer visibility alone, so turning on
   * Interiors while hoops are filtered still shows the interiors.
   * My markers and reveals bypass the filter, as they bypass layers.
   */
  enabledKinds: ReadonlySet<KindId> | null = null,
): boolean {
  if (place.layerId === 'my-markers') return true;
  if (revealIds.has(place.id)) return true;
  const layer = layers.find((candidate) => candidate.id === place.layerId);
  if (!layer?.visible) return false;
  if (enabledKinds === null) return true;
  if (!isKindManagedLayer(place.layerId)) return true;
  const kind = kindForPlace(place);
  return kind !== null && enabledKinds.has(kind);
}

/** The places the map and the Find list may show right now. */
export function visiblePlaces(
  places: readonly Place[],
  layers: readonly LayerDefinition[],
  revealIds: RevealIds = new Set(),
  enabledKinds: ReadonlySet<KindId> | null = null,
): Place[] {
  return places.filter((place) => isPlaceVisible(place, layers, revealIds, enabledKinds));
}

/**
 * The layers an Ask answer may draw records from — deterministic, from
 * the question alone:
 * - the question names layers → ONLY those layers (plus My markers).
 *   A visible-but-unasked layer never hijacks the answer.
 * - the question names no layer → the layers already visible (plus
 *   My markers). Nothing hidden is ever in scope.
 * The AI is only ever sent records from this set, so it cannot name,
 * hint at, or count anything outside it.
 */
export function askAllowedLayerIds(
  requestedLayerIds: readonly string[],
  layers: readonly LayerDefinition[],
): ReadonlySet<string> {
  if (requestedLayerIds.length > 0) {
    return new Set([...requestedLayerIds, 'my-markers']);
  }
  return new Set([...visibleLayerIds(layers), 'my-markers']);
}
