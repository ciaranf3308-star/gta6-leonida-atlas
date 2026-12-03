import type { Place, Position } from '../../domain/types';
import { isUnnamedPlace } from '../../domain/types';
import { BASEMAP_BOUNDS, containsPosition, isValidPosition, type MapBounds } from './coordinates';

type PositionedPlace = Place & { position: Position };
export interface SpatialIndex {
  cellSize: number;
  cells: Map<string, PositionedPlace[]>;
}
export interface PlaceCluster {
  id: string;
  position: Position;
  places: PositionedPlace[];
}
export interface ClusterOptions {
  zoom: number;
  enabled: boolean;
  selectedId?: string | null;
  maxMarkers?: number;
  /** v0.33.1: places that never merge into a cluster — kinded
   * gameplay pins (cards, loot, hoops...) and plain-residential
   * dots. Each renders as its own singleton group, on its own
   * spot, even when coincident with other places. The selected
   * place and the regional labels were already protected; this
   * extends the same mechanism to the two classes the user's
   * 2026-11-28 verdict was about. */
  protectedIds?: ReadonlySet<string>;
}

/** v0.33.1: at this zoom and closer every place pin is individual —
 * clusters shrink to island zoom only (zoom < -1.5). The user's
 * island view sits at ≈ -0.5, so his whole frame is cluster-free.
 * MapView enforces this by bypassing clusterPlaces entirely at
 * this zoom and above; clusterPlaces itself keeps its old contract
 * (it is the over-budget fallback in the island band). */
export const NO_CLUSTER_MIN_ZOOM = -1.5;

/**
 * Hero pins (v0.16.0): at full-map zoom the reference shows about a
 * dozen small icon pins, never a wall of numbered circles. When the
 * user is zoomed all the way out, only the most useful places draw:
 * named regions first, then named places spread one per grid cell so
 * they cover the map instead of bunching in Vice City. Everything else
 * waits for a zoom-in — the data is still there, it just does not pay
 * a DOM node until the player is close enough to read it.
 *
 * v0.33 D-6: `exemptLayerIds` is the set-drive exemption — when a
 * single set's layer is soloed (the state Lane C drives; MapView
 * derives it from "only this set's layer visible"), that set's pins
 * bypass the cell collapse AND the maxHero cap, and all of them show.
 * A set's pins are sparse — Delights 5 island-wide; a 32-pin set is
 * still readable. Exempt pins still mark their cells used, so the
 * non-exempt fill never piles onto an exempt pin's cell. Outside a
 * set drive the hero rule stands.
 *
 * v0.33 Lane C (D-3): `exemptPlaceIds` is the same exemption by
 * PLACE id — a set drive's members ride every layer (Harley is a
 * `loot-collectibles` pin, not a `cards:*` pin), so exempting the
 * layer would exempt the whole layer's 20 pins. The drive passes
 * its member place ids; only those pins bypass the collapse. */
export function selectHeroPlaces(
  places: readonly Place[],
  maxHero = 24,
  exemptLayerIds: ReadonlySet<string> = new Set(),
  exemptPlaceIds: ReadonlySet<string> = new Set(),
): PositionedPlace[] {
  const positioned = places.filter((place): place is PositionedPlace =>
    isValidPosition(place.position),
  );
  const named = (place: PositionedPlace) =>
    // §A9.3 / v0.33 D-1: unnamed is isUnnamedPlace, not `title !== '?'`
    // — the old check let "?, Downtown, Vice City" through as a hero
    // pin (its title is not exactly "?"). A typed "?" is still
    // unnamed, so it never draws as a hero pin either; it pins at
    // closer zooms once the index job has typed it (pin-visibility).
    !isUnnamedPlace(place) &&
    // v0.31.1: the Loot Map places are named guide positions, only
    // their verification is pending — unlike the unnamed "?" places
    // they belong on the island overview. Tentative GTADB names
    // ("Name?") stay out: their names are not confirmed.
    (place.evidence !== 'uncertain' ||
      place.layerId === 'loot-heists' ||
      place.layerId === 'loot-collectibles');
  const regions = positioned.filter((place) => place.layerId === 'regions').slice(0, 12);
  const picked: PositionedPlace[] = [...regions];
  const pickedIds = new Set(picked.map((place) => place.id));
  const priority = (place: PositionedPlace) =>
    place.layerId === 'lootable'
      ? 0
      : place.layerId === 'interiors'
        ? 1
        : place.layerId.startsWith('shops-')
          ? 2
          : 3;
  const cell = 2200;
  const usedCells = new Set<string>();
  for (const place of regions) {
    usedCells.add(
      `${Math.floor(place.position.x / cell)}:${Math.floor(place.position.y / cell)}`,
    );
  }
  // v0.33 D-6 / Lane C: the set-drive exemption — every exempt pin
  // shows, no cell collapse, no maxHero cap. Their cells are marked
  // used so the fill below never stacks a second hero pin onto an
  // exempt pin. Exemption is by layer (a soloed cards:* layer) OR
  // by place (a drive member from any layer — Harley rides
  // loot-collectibles); a place id exempts ONLY that pin, never its
  // layer-mates.
  if (exemptLayerIds.size > 0 || exemptPlaceIds.size > 0) {
    for (const place of positioned) {
      if (pickedIds.has(place.id)) continue;
      const exempt =
        exemptLayerIds.has(place.layerId) || exemptPlaceIds.has(place.id);
      if (!exempt || !named(place)) continue;
      picked.push(place);
      pickedIds.add(place.id);
      usedCells.add(
        `${Math.floor(place.position.x / cell)}:${Math.floor(place.position.y / cell)}`,
      );
    }
  }
  const candidates = positioned
    .filter((place) => !pickedIds.has(place.id) && named(place))
    .sort((a, b) => priority(a) - priority(b));
  // v0.33.4: a candidate pin never holds a hero cell against a pin
  // that sits on a verified position. The 1,921-pin import flooded
  // the western cells, so the spatial-index query order handed hero
  // cells to candidate pins and the host-pinned cards dropped out of
  // the island sample — Jason's cell -3:1 went to a candidate vehicle
  // in the same 512-column, earlier row (Lane B (e) + Lane C TRAP
  // failed on cardPin('Jason')). A candidate is any pin the generated
  // files mark 'fbrito-import' or 'gtatown-api'; everything else in
  // the catalogue sits on a GTADB / guide / host position. The rule
  // only decides a contested cell: the first verified pin in query
  // order takes it, and a verified pin arriving later displaces a
  // candidate that claimed it — a candidate never displaces a
  // verified pick, and neither ever displaces a region / exempt pick
  // (those cells are in usedCells but not in cellOwner). The fill
  // still stops adding NEW cells at maxHero, but the loop scans the
  // whole candidate list so a verified pin past the cap can still
  // displace a candidate — and (v0.34.7) can still claim a cell
  // nobody holds: see the cap line below.
  const isCandidatePin = (place: PositionedPlace) =>
    place.tags.includes('fbrito-import') || place.tags.includes('gtatown-api');
  const cellOwner = new Map<string, number>();
  for (const place of candidates) {
    const key = `${Math.floor(place.position.x / cell)}:${Math.floor(place.position.y / cell)}`;
    const ownerIdx = cellOwner.get(key);
    if (ownerIdx !== undefined) {
      const owner = picked[ownerIdx]!;
      if (isCandidatePin(owner) && !isCandidatePin(place)) {
        pickedIds.delete(owner.id);
        picked[ownerIdx] = place;
        pickedIds.add(place.id);
      }
      continue;
    }
    if (usedCells.has(key)) continue;
    // v0.34.7: a VERIFIED pin in a free cell is never dropped by the
    // cap. The cap still stops the fill claiming new cells — but only
    // for candidates. The Lane C Flamer case: a highlighted card's
    // exemption takes a slot first, so the fill claims one fewer cell
    // before the cap binds; when a verified pin then arrives in an
    // unclaimed cell, the budget is full but the cell is free, and
    // the old `continue` dropped a real gameplay pin from the map
    // (the exit-drive comparison caught it missing). A verified pin
    // never loses its cell to a candidate (v0.33.4); it does not
    // lose a free cell to the cap either. The hero set may exceed
    // maxHero by the number of such pins — only verified pins, only
    // unclaimed cells, so the overrun is bounded by the edge case.
    if (picked.length >= maxHero && isCandidatePin(place)) continue;
    usedCells.add(key);
    cellOwner.set(key, picked.length);
    picked.push(place);
    pickedIds.add(place.id);
  }
  return picked;
}

export function buildSpatialIndex(places: readonly Place[], cellSize = 512): SpatialIndex {
  if (!Number.isFinite(cellSize) || cellSize <= 0)
    throw new Error('Spatial cell size must be positive.');
  const cells = new Map<string, PositionedPlace[]>();
  for (const place of places) {
    if (!isValidPosition(place.position)) continue;
    const key = `${Math.floor(place.position.x / cellSize)}:${Math.floor(place.position.y / cellSize)}`;
    const bucket = cells.get(key) ?? [];
    bucket.push(place as PositionedPlace);
    cells.set(key, bucket);
  }
  return { cellSize, cells };
}

/** Cell lookup avoids scanning the full catalogue for each settled map movement. */
export function querySpatialIndex(index: SpatialIndex, bounds: MapBounds): PositionedPlace[] {
  if (![bounds.west, bounds.east, bounds.south, bounds.north].every(Number.isFinite)) return [];
  const west = Math.max(bounds.west, BASEMAP_BOUNDS.west);
  const east = Math.min(bounds.east, BASEMAP_BOUNDS.east);
  const south = Math.max(bounds.south, BASEMAP_BOUNDS.south);
  const north = Math.min(bounds.north, BASEMAP_BOUNDS.north);
  if (west > east || south > north) return [];
  const result: PositionedPlace[] = [];
  for (
    let column = Math.floor(west / index.cellSize);
    column <= Math.floor(east / index.cellSize);
    column++
  ) {
    for (
      let row = Math.floor(south / index.cellSize);
      row <= Math.floor(north / index.cellSize);
      row++
    ) {
      for (const place of index.cells.get(`${column}:${row}`) ?? []) {
        if (containsPosition(bounds, place.position)) result.push(place);
      }
    }
  }
  return result;
}

/**
 * v0.33.5 — the 120-DOM cap rank for one place, shared by MapView's
 * two cap sorts (the clustering branch and the no-clustering branch).
 *
 * -1: the selected pin or an Ask-highlighted pin — a place the
 *   player explicitly asked to see must never be the one the cap
 *   drops (the v0.33.4 Lucky fix; the clustering branch ranks it
 *   first here too, so a selected pin survives even when the
 *   viewport holds more than 120 protected singletons).
 *  0: a card pin (layerId starts with 'cards:'). Cards are the
 *   completion tracker's backbone — the 480-slot checklist the user
 *   drives around collecting — and the codebase already privileges
 *   them at island zoom (hero displacement, set-drive exemption,
 *   "protected singletons"). At island zoom (-2, All on) the
 *   viewport holds 187 kinded pins; without this tier the cap cut
 *   the Rialto island cards (Anthony Ross, John Morgan, Noah Marcus)
 *   while keeping western shop pins.
 *  1: any other kinded (gameplay) pin.
 *  2: unkinded.
 * Inside a rank, compareCapOrder breaks ties by distance to the
 * viewport centre, then catalogue order (co-located pins).
 */
export function capRank(
  place: { id: string; layerId: string },
  kind: string | null,
  selectedId?: string | null,
  highlightIds?: ReadonlySet<string>,
): number {
  if (place.id === selectedId || (highlightIds && highlightIds.has(place.id))) return -1;
  if (kind === null) return 2;
  return place.layerId.startsWith('cards:') ? 0 : 1;
}

/**
 * v0.33.5 — the 120-DOM cap's ordering, shared by MapView's two
 * cap sorts (the clustering branch and the no-clustering branch).
 *
 * Rank (capRank) still wins: selected/highlighted first, then
 * cards, then other kinded pins, then the rest. The tiebreak inside
 * a rank is distance to the viewport centre, NOT catalogue order.
 * The shops import added 806 kinded pins; at island zoom (-2, All
 * on) the (a2) viewport holds 187 kinded pins, and the old
 * catalogue-order slice cut the Rialto island cards (Anthony Ross,
 * John Morgan, Noah Marcus — cell-major order 143–146) while
 * keeping western shop pins the player wasn't looking at. The cap
 * still drops pins past 120 — it just drops the farthest ones
 * first, after the cards. Catalogue order breaks exact ties
 * (co-located pins) deterministically.
 */
export function compareCapOrder(
  aRank: number,
  bRank: number,
  aPosition: { x: number; y: number },
  bPosition: { x: number; y: number },
  centre: { x: number; y: number },
  aOrder = 0,
  bOrder = 0,
): number {
  if (aRank !== bRank) return aRank - bRank;
  const aDist =
    (aPosition.x - centre.x) ** 2 + (aPosition.y - centre.y) ** 2;
  const bDist =
    (bPosition.x - centre.x) ** 2 + (bPosition.y - centre.y) ** 2;
  if (aDist !== bDist) return aDist - bDist;
  return aOrder - bOrder;
}

/** Screen-sized cells create stable groups. At extreme density grouping is a mandatory DOM budget. */
export function clusterPlaces(places: readonly Place[], options: ClusterOptions): PlaceCluster[] {
  const positioned = places.filter((place): place is PositionedPlace =>
    isValidPosition(place.position),
  );
  // v0.16.0: never render thousands of DOM pins — that was the real
  // lag on his phone. 120 markers max at any zoom; hero mode below
  // takes over entirely at full-map zoom.
  const maxMarkers = Math.max(32, options.maxMarkers ?? 120);
  if (!options.enabled && positioned.length <= maxMarkers) {
    return positioned.map((place) => ({ id: place.id, position: place.position, places: [place] }));
  }
  let cellSize = 60 / Math.pow(2, Number.isFinite(options.zoom) ? options.zoom : 0);
  // Keep the small reference-region set legible while reserving a bounded part of the DOM budget.
  const referenceIds = new Set(
    positioned
      .filter((place) => place.layerId === 'regions')
      .slice(0, 12)
      .map((place) => place.id),
  );
  // The selected place and the regional labels are never absorbed into
  // a cluster — they stay independently focusable. Everything else
  // may merge (see mergeCloseClusters). v0.33.1 adds the caller's
  // protectedIds (kinded pins + plain-residential dots) to the same
  // set, so the bucket key below keeps them singleton too.
  const protectedMemberIds = new Set<string>(referenceIds);
  if (options.selectedId) protectedMemberIds.add(options.selectedId);
  for (const id of options.protectedIds ?? []) protectedMemberIds.add(id);
  let groups: PlaceCluster[] = [];
  // Doubling cell size converges to at most four spatial quadrants plus the selected place.
  for (let pass = 0; pass < 32; pass++) {
    const buckets = new Map<string, PositionedPlace[]>();
    for (const place of positioned) {
      const key = protectedMemberIds.has(place.id)
        ? `reference:${place.id}`
        : `grid:${cellSize}:${Math.floor(place.position.x / cellSize)}:${Math.floor(place.position.y / cellSize)}`;
      const bucket = buckets.get(key) ?? [];
      bucket.push(place);
      buckets.set(key, bucket);
    }
    groups = [...buckets].map(([id, members]) => ({
      id: members.length === 1 ? members[0]!.id : id,
      position: members.reduce(
        (sum, place) => ({
          x: sum.x + place.position.x / members.length,
          y: sum.y + place.position.y / members.length,
        }),
        { x: 0, y: 0 },
      ),
      places: members,
    }));
    if (groups.length <= maxMarkers) return mergeCloseClusters(groups, options, protectedMemberIds);
    cellSize *= 2;
  }
  return mergeCloseClusters(groups, options, protectedMemberIds);
}

/**
 * Neighbouring grid buckets can still sit almost on top of each other
 * when their centroids land near a shared cell edge, so their circles
 * overlap on screen — the one thing the reference screens never do.
 * Merge any two clusters closer than a cluster's own diameter
 * (48 screen px, a 40px circle plus breathing room), repeating until
 * every pair is separated or the pass budget runs out. Merging never
 * drops a place: the merged cluster carries both member lists.
 */
function mergeCloseClusters(
  groups: PlaceCluster[],
  options: ClusterOptions,
  protectedMemberIds: ReadonlySet<string>,
): PlaceCluster[] {
  const zoom = Number.isFinite(options.zoom) ? options.zoom : 0;
  const minSeparation = 48 / Math.pow(2, zoom);
  const merged = [...groups];
  for (let pass = 0; pass < 8; pass++) {
    let didMerge = false;
    for (let i = 0; i < merged.length && !didMerge; i++) {
      const a = merged[i]!;
      // A group holding the selected place or a regional label is
      // never absorbed — its id is the plain place id for a single,
      // so the check is on its members, not the bucket id.
      if (a.places.some((place) => protectedMemberIds.has(place.id))) continue;
      for (let j = i + 1; j < merged.length; j++) {
        const b = merged[j]!;
        if (b.places.some((place) => protectedMemberIds.has(place.id))) continue;
        const dx = a.position.x - b.position.x;
        const dy = a.position.y - b.position.y;
        if (dx * dx + dy * dy < minSeparation * minSeparation) {
          const members = [...a.places, ...b.places];
          merged[i] = {
            id: `merged:${a.id}+${b.id}`,
            position: members.reduce(
              (sum, place) => ({
                x: sum.x + place.position.x / members.length,
                y: sum.y + place.position.y / members.length,
              }),
              { x: 0, y: 0 },
            ),
            places: members,
          };
          merged.splice(j, 1);
          didMerge = true;
          break;
        }
      }
    }
    if (!didMerge) return merged;
  }
  return merged;
}
