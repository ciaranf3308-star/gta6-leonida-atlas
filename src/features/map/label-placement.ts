// Label placement — v0.30.0 map lane, v0.33.2 canvas text layer.
//
// Two systems live here, both pure (no Leaflet, no DOM —
// node-testable):
// - The canvas TEXT labels (v0.33.2): named non-gameplay places get
//   their name WRITTEN on the map, Google Maps style — text, not a
//   pin. Pins are gameplay only. The classifier (isTextLabelPlace),
//   the name (textLabelFor) and the placement (placeCanvasTextLabels)
//   are in this file; the canvas itself is text-label-layer.ts.
// - The likely-area labels (v0.32 regions fix) and the geo-label
//   pills (§6.4, v0.32 lane 3), unchanged below.
//
// What was removed, and why (v0.33.2, the user's 2026-11-29 rule:
// "House names / addresses again should be handled like roads...
// Means pins are just pins then"): the DOM pin-label tooltips
// (computeLabelPlacements / labelOffsetForPin / labelWidthFor) —
// every place labelling itself next to its pin at street zoom was
// the overlapping-labels mess, and a gameplay pin's name now lives
// in its sheet, not on the map. The selected pin's ringed-label
// shrink-to-fit rule went with them (v0.32 step-9, Demo A a08) —
// the ring stays, the tooltip does not.

import { isUnnamedPlace, type Place } from '../../domain/types';
import { kindForPlace } from './place-icons';

// ---- Canvas text labels (v0.33.2) ----
//
// A named place that is NOT gameplay gets its name written on the
// map as canvas text — Google Maps style. The source is the FIRST
// part of its in-game address (the place name); a "?" place has no
// name to write and gets no label, and no name is ever invented.
//
// What is gameplay (keeps a pin, gets NO map text): kinded pins
// (cards, loot, gyms, equipment, weapons, breakables), shops,
// enterables (interiors / lootable), gang-op regions, loot-heists,
// and the player's own markers. What is text: the named GTADB
// places in the 'community' layer — plain houses, bridges, named
// landmarks. Deliberately NOT text:
// - 'uncertain' named places: they carry unconfirmed / may-not-exist
//   tags — writing their names as map text would launder the
//   uncertainty. They keep their '?' pins.
// - 'regions' places (Vice City, Leonida Keys, ...): they duplicate
//   the geo-label pills, which already show the same names.
// - Roads/corners: text-or-nothing, and we have NO road geometry
//   (0 polylines). Measured 2026-11-29 (scripts/measure-text-labels.ts):
//   27 distinct street tokens / 220 records, spans up to 2960x2896
//   (SW 4th St) and 717x3296 (Catalan Blvd) — a single anchor per
//   street is invented placement, and a street name drawn at a
//   building's point reads as the building's name. Roads stay out.
// A closed place (31 in 'community') still gets its name — the
// building exists; the closed status is in its sheet, not the label.

/**
 * The label text for a place: the first comma-part of its title
 * (the in-game address's name part) — "Vercetti Estate" from
 * "Vercetti Estate, Starfish Island", "Bridge" from "Bridge,
 * Rialto Islands". Null when there is no name to write: a "?"
 * place, a bare address, an "Unnamed ..." record. Never invented.
 */
export function textLabelFor(place: Pick<Place, 'title'>): string | null {
  if (isUnnamedPlace(place)) return null;
  const name = place.title.split(',')[0]?.trim() ?? '';
  return name === '' ? null : name;
}

/**
 * Whether a place's name belongs on the map as canvas text.
 * Named + positioned + 'community' layer + not kinded + not
 * enterable. Everything else is a pin (gameplay), a region label,
 * an uncertain '?' pin, or nothing at all.
 */
export function isTextLabelPlace(
  place: Pick<Place, 'title' | 'layerId' | 'tags' | 'position'>,
): boolean {
  if (!place.position) return false;
  if (place.layerId !== 'community') return false;
  if (kindForPlace(place) !== null) return false;
  if (place.tags.includes('enterable')) return false;
  return textLabelFor(place) !== null;
}

/** Text fades in as the camera approaches the island view and
 *  is fully readable AT the user's framing. The first version
 *  ramped 0.5 -> 0.75, which left the labels invisible at exactly
 *  the zoom a player lands on (zoomSnap 0.25 — 0.5 is a snap step,
 *  so alpha was 0 there); the v0332 probe caught it (0 of 8 island
 *  labels placed at zoom 0.5). The second version ramped 0.25 ->
 *  0.5 — readable at street zoom, but still invisible at his
 *  locked reference framing (the gtatown Rialto shot, ~-0.3:
 *  his words, 2026-11-29 00:41 — "the houses and road show as
 *  text labels to give way more visual distinction to the
 *  icons"). The fade now starts at district zoom (-1) and is
 *  full at -0.25, so the names are readable at his framing
 *  (alpha 0.67 at -0.5, 1 at -0.25) and the island zoom (-2)
 *  stays clean. The density is tiny there (2 names in frame at
 *  the island centre) — no clutter risk. */
export const TEXT_LABEL_MIN_ZOOM = -1;
export const TEXT_LABEL_FULL_ZOOM = -0.25;

/** Label opacity for a zoom: 0 at district zoom and below, 1 from -0.25 up. */
export function textLabelAlpha(zoom: number): number {
  if (zoom < TEXT_LABEL_MIN_ZOOM) return 0;
  if (zoom >= TEXT_LABEL_FULL_ZOOM) return 1;
  return (zoom - TEXT_LABEL_MIN_ZOOM) / (TEXT_LABEL_FULL_ZOOM - TEXT_LABEL_MIN_ZOOM);
}

/** One line of canvas text: 12px font, 16px line box. */
export const TEXT_LABEL_HEIGHT_PX = 16;

/** The draw never places more than this many labels — the
 *  collision suppression, not the cap, is the limiter (the densest
 *  street-zoom window measured holds 24 candidates). */
export const TEXT_LABEL_MAX_PER_DRAW = 100;

/** Vertical nudge tried when the centred anchor is blocked: the
 *  label moves at most this far from its place's point, never off
 *  it. Centre first, then above, then below. */
export const TEXT_LABEL_NUDGE_PX = 20;

export interface CanvasTextLabelCandidate {
  /** Place id — the caller maps it back. */
  id: string;
  text: string;
  /** Container point of the place (its honest anchor). */
  point: { x: number; y: number };
  /** Measured text width in px (ctx.measureText, font already set
   *  by the caller — the pure placement cannot measure text). */
  width: number;
}

export interface CanvasTextLabelPlacement {
  /** Label rect in container points. */
  rect: GeoLabelRect;
  /** The anchor actually used — the place's point, or up to 20px
   *  above/below it. The label never leaves its place's neighbourhood. */
  anchor: { x: number; y: number };
}

/**
 * Where each canvas text label draws: centred on its place's point
 * when that clears everything, nudged up to 20px above or below
 * when it does not, suppressed when no anchor clears. The same
 * precedent as the geo pills and the old pin labels: suppression,
 * never movement off the anchor — a label that fits nowhere is
 * skipped, and it returns as soon as the geometry frees up (the
 * draw re-runs on every moveend/zoomend).
 *
 * A label NEVER covers a gameplay pin: the pin keep-outs are the
 * rendered pins' 48px boxes (72px for a ringed pin — the caller
 * passes the bigger box for those). Labels never overlap each
 * other either. The gap convention is the file's usual one: 4px
 * horizontal, 2px vertical between neighbouring rects. First in
 * input order wins; the input order is the caller's (the visible
 * places in layer order).
 */
export function placeCanvasTextLabels(
  candidates: readonly CanvasTextLabelCandidate[],
  pinKeepOuts: readonly GeoLabelRect[],
  viewport: { width: number; height: number },
  maxLabels = TEXT_LABEL_MAX_PER_DRAW,
): { placed: Map<string, CanvasTextLabelPlacement>; suppressed: number } {
  const placed = new Map<string, CanvasTextLabelPlacement>();
  const placedRects: GeoLabelRect[] = [];
  const overlaps = (
    rect: GeoLabelRect,
    other: GeoLabelRect,
  ): boolean =>
    rect.left < other.right + 4 &&
    rect.right > other.left - 4 &&
    rect.top < other.bottom + 2 &&
    rect.bottom > other.top - 2;
  const fits = (rect: GeoLabelRect): boolean =>
    rect.left >= 0 &&
    rect.right <= viewport.width &&
    rect.top >= 0 &&
    rect.bottom <= viewport.height &&
    !pinKeepOuts.some((pin) => overlaps(rect, pin)) &&
    !placedRects.some((other) => overlaps(rect, other));

  let suppressed = 0;
  for (const candidate of candidates) {
    if (placed.size >= maxLabels) {
      suppressed++;
      continue;
    }
    const halfWidth = candidate.width / 2;
    const halfHeight = TEXT_LABEL_HEIGHT_PX / 2;
    let placement: CanvasTextLabelPlacement | null = null;
    for (const dy of [0, -TEXT_LABEL_NUDGE_PX, TEXT_LABEL_NUDGE_PX]) {
      const anchor = { x: candidate.point.x, y: candidate.point.y + dy };
      const rect = {
        left: anchor.x - halfWidth,
        right: anchor.x + halfWidth,
        top: anchor.y - halfHeight,
        bottom: anchor.y + halfHeight,
      };
      if (fits(rect)) {
        placement = { rect, anchor };
        break;
      }
    }
    if (!placement) {
      suppressed++;
      continue;
    }
    placed.set(candidate.id, placement);
    placedRects.push(placement.rect);
  }
  return { placed, suppressed };
}

// ---- Likely-area labels (v0.32 regions fix, lane 1) ----
//
// A likely-area label is a fixed-width block anchored on its
// region — the region IS the honest anchor, so the label may move
// inside its own region but never outside it. Placement is two
// passes over live geometry (the layer measures the real tooltip
// sizes and region boxes; nothing here is estimated):
// - Pass 1: a label that fits at its region's CENTRE stays there,
//   first in group order wins against pills and earlier labels.
// - Pass 2: a label that does not fit at centre is RE-PLACED —
//   the nearest clear anchor inside its own region, nearest the
//   centre first, so movement is minimal and the chip still sits
//   on the region it names. The Kelly County extent label goes
//   first in pass 2 (R3b requires it visible at island zoom);
//   the rest follow in group order.
// - A label with no clear anchor anywhere in its region is
//   suppressed, never moved off its region — the same precedent
//   as the geo pills and the pin labels in this file. At island
//   zoom that is unavoidable for some labels: 17 fixed-width
//   labels and 5 county pills cannot all fit a 390px viewport
//   (measured live 2026-11-26: 7 of 17 show, 0px² overlap).
//   Suppression is reversible: the layer re-runs the pass on every
//   moveend/zoomend, so a label returns as soon as the geometry
//   frees up (zoom in and all 17 show). The rect itself always
//   stays drawn — only the label chip is hidden, and the op stays
//   reachable via Find / Ask / Journal.

export interface LikelyAreaLabelCandidate {
  /** Group key (groupLikelyAreas key) — the caller maps it back. */
  key: string;
  /** The label's live screen size in px (the fixed CSS width, and
   *  the measured height — the height is content-dependent, so
   *  only the live measurement is true). */
  width: number;
  height: number;
  /** The region's centre in container points (the honest anchor,
   *  and the pass-1 position). */
  centre: { x: number; y: number };
  /** The region's screen box in container points — the pass-2
   *  search area. The anchor never leaves this box. */
  region: GeoLabelRect;
  /** True for the Kelly County extent group: R3b requires that
   *  label visible at island zoom, so it goes first in pass 2. */
  isPriority?: boolean;
}

/** The gap convention, shared with placeGeoLabels in this file: 4px
 *  horizontal, 2px vertical between neighbouring chips. */
const LIKELY_AREA_LABEL_GAP_X_PX = 4;
const LIKELY_AREA_LABEL_GAP_Y_PX = 2;

/** Pass-2 anchor grid step in px. 10px finds the live slots
 *  (measured 2026-11-26) while keeping the candidate count small. */
const LIKELY_AREA_ANCHOR_STEP_PX = 10;

/** Pass-2 never searches further than this from the centre: at
 *  close zoom a region's screen box is thousands of px across,
 *  and the grid over the whole box would be unbounded — while the
 *  slot that clears a pill is always nearby (a pill is ~32px). */
const LIKELY_AREA_SEARCH_RADIUS_PX = 300;

/** The chosen anchor per group key, in container points — or null
 *  when the label is suppressed (no clear anchor in its region). */
export type LikelyAreaPlacements = Map<
  string,
  { x: number; y: number } | null
>;

function likelyAreaLabelBox(
  anchor: { x: number; y: number },
  width: number,
  height: number,
): GeoLabelRect {
  return {
    left: anchor.x - width / 2,
    right: anchor.x + width / 2,
    top: anchor.y - height / 2,
    bottom: anchor.y + height / 2,
  };
}

/**
 * Where each likely-area label anchors: its region's centre when
 * that fits, the nearest clear anchor inside its own region when
 * it does not, null when no anchor in the region clears the geo
 * pills, the already-placed labels and the viewport. All rects
 * are in the same space (container points); the viewport is the
 * map container's size. Two passes: pass 1 keeps centre-fitting
 * labels exactly on centre (group order); pass 2 re-places the
 * rest, priority group first, nearest clear anchor first.
 */
export function placeLikelyAreaLabels(
  candidates: readonly LikelyAreaLabelCandidate[],
  geoPillRects: readonly GeoLabelRect[],
  viewport: { width: number; height: number },
): LikelyAreaPlacements {
  const placements: LikelyAreaPlacements = new Map();
  const placedRects: GeoLabelRect[] = [];
  const overlaps = (rect: GeoLabelRect, other: GeoLabelRect) =>
    rect.left < other.right + LIKELY_AREA_LABEL_GAP_X_PX &&
    rect.right > other.left - LIKELY_AREA_LABEL_GAP_X_PX &&
    rect.top < other.bottom + LIKELY_AREA_LABEL_GAP_Y_PX &&
    rect.bottom > other.top - LIKELY_AREA_LABEL_GAP_Y_PX;
  const boxFits = (box: GeoLabelRect) =>
    box.left >= 0 &&
    box.right <= viewport.width &&
    box.top >= 0 &&
    box.bottom <= viewport.height &&
    !geoPillRects.some((pill) => overlaps(box, pill)) &&
    !placedRects.some((placed) => overlaps(box, placed));

  // Pass 1 — the centre, in group order.
  const suppressed: LikelyAreaLabelCandidate[] = [];
  for (const candidate of candidates) {
    const box = likelyAreaLabelBox(
      candidate.centre,
      candidate.width,
      candidate.height,
    );
    if (boxFits(box)) {
      placements.set(candidate.key, { ...candidate.centre });
      placedRects.push(box);
    } else {
      suppressed.push(candidate);
    }
  }

  // Pass 2 — re-place inside the region, nearest the centre first.
  // The priority group (Kelly County extent, R3b) goes first; the
  // rest follow in group order.
  const pass2 = [
    ...suppressed.filter((candidate) => candidate.isPriority),
    ...suppressed.filter((candidate) => !candidate.isPriority),
  ];
  for (const candidate of pass2) {
    const anchor = nearestClearAnchor(candidate, boxFits);
    if (anchor) {
      placements.set(candidate.key, anchor);
      placedRects.push(
        likelyAreaLabelBox(anchor, candidate.width, candidate.height),
      );
    } else {
      placements.set(candidate.key, null);
    }
  }
  // Labels that fit at centre were set in pass 1; every suppressed
  // label is set in pass 2 (anchor or null) — the map is complete.
  return placements;
}

/**
 * The nearest anchor to the region's centre, inside the region
 * box, whose label box fits (viewport + pills + placed labels).
 * Anchors are tried on a 10px grid ordered by distance from the
 * centre, so movement is minimal; the search never leaves the
 * region box or a 300px radius around the centre.
 */
function nearestClearAnchor(
  candidate: LikelyAreaLabelCandidate,
  boxFits: (box: GeoLabelRect) => boolean,
): { x: number; y: number } | null {
  const { centre, region } = candidate;
  const minX = Math.max(
    region.left,
    centre.x - LIKELY_AREA_SEARCH_RADIUS_PX,
  );
  const maxX = Math.min(
    region.right,
    centre.x + LIKELY_AREA_SEARCH_RADIUS_PX,
  );
  const minY = Math.max(
    region.top,
    centre.y - LIKELY_AREA_SEARCH_RADIUS_PX,
  );
  const maxY = Math.min(
    region.bottom,
    centre.y + LIKELY_AREA_SEARCH_RADIUS_PX,
  );
  const points: { x: number; y: number; d: number }[] = [];
  for (let x = minX; x <= maxX; x += LIKELY_AREA_ANCHOR_STEP_PX) {
    for (let y = minY; y <= maxY; y += LIKELY_AREA_ANCHOR_STEP_PX) {
      points.push({ x, y, d: Math.hypot(x - centre.x, y - centre.y) });
    }
  }
  // The centre itself is a candidate too (it was tried in pass 1
  // and failed, but it anchors the sort); nearest first keeps the
  // movement minimal.
  points.sort((a, b) => a.d - b.d);
  for (const point of points) {
    const box = likelyAreaLabelBox(point, candidate.width, candidate.height);
    if (boxFits(box)) return { x: point.x, y: point.y };
  }
  return null;
}

// ---- Geo-label pills (§6.4, v0.32 lane 3) ----
//
// One rule: a geo pill renders only if its screen rect is clear —
// clear of every ringed pin's face+ring box (the selected pin and
// Ask-highlight pins) and clear of every pill already placed. First
// in geoLabelsForView order (alphabetical by area name) wins; the
// rest are suppressed, never moved.
//
// Why this rule, and why the candidates lost:
// - Suppress-vs-selected-pin alone leaves pill/pill overlap when
//   nothing is selected, and misses the second instance (a county
//   pill behind ringed Ask-highlight diamonds at island zoom).
// - Hide-only-the-selected-place's-own-area pill leaves the sibling
//   pill standing: at Starlet Motel the "Gellhorn" pill is a different
//   area from the selected place, and it still overlapped the pin
//   face by 992px² (DEMOS-STEP9 Gap 2).
// - Stagger/stack the pills that share an anchor: stacking keeps
//   them centred on the pin face, so the pin still punches through;
//   moving a pill off its anchor invents a position for an area whose
//   only honest anchor is its centroid (member-bbox centre).
// Suppression is also the existing precedent in this file: a pin
// label that would land on an earlier label is skipped, not moved.
//
// The two pills at Starlet Motel share (nearly) one anchor because
// their areas' centroids are 38 map-units apart: area:gellhorn
// (-5354.67, 3461.86) and area:starlet-motel--kelly-county
// (-5316.82, 3471.64). The same shape recurs wherever two areas
// nearly coincide (duplicate-name areas: Port Gellhorn, Millport).

export interface GeoLabelCandidate {
  areaId: string;
  name: string;
  /** Map coordinates of the area centroid (the marker anchor). */
  position: { x: number; y: number };
  /** Container point of the centroid (the pill's screen centre). */
  point: { x: number; y: number };
}

/**
 * Estimated pill width in px. Measured live 2026-11-26 at 390px
 * DPR 2: Gellhorn 92px / 8 chars, Starlet Motel 124 / 13, Kelly
 * County 118 / 12, Leonard County 140 / 14, Vice-Dale County 149 /
 * 15 — 7.7–8.7px per char over the 24px horizontal padding (5px
 * 12px in map.css, 13px condensed caps + 2px letter-spacing), so
 * 9px/char + 24px covers every measured pill. Over-estimating is
 * the safe direction: a pill whose estimate touches a pin is
 * suppressed, never drawn under one.
 */
export function geoLabelWidthFor(name: string): number {
  return name.length * 9 + 24;
}

/** Pill height in px — measured 31.5px live (padding + 13px caps). */
export const GEO_LABEL_HEIGHT_PX = 32;

export interface GeoLabelRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** The pill's screen box: centred on its anchor, estimated width. */
export function geoLabelRectFor(
  anchor: { x: number; y: number },
  name: string,
): GeoLabelRect {
  const halfWidth = geoLabelWidthFor(name) / 2;
  const halfHeight = GEO_LABEL_HEIGHT_PX / 2;
  return {
    left: anchor.x - halfWidth,
    right: anchor.x + halfWidth,
    top: anchor.y - halfHeight,
    bottom: anchor.y + halfHeight,
  };
}

/**
 * Half-size of a ringed pin's keep-out box: the pin face is 32px
 * and a ringed pin's outer edge sits 32px from its centre, plus a
 * 4px margin — the same clearance the canvas text labels use, so
 * the two label systems agree about where a ringed pin ends.
 */
export const RINGED_PIN_KEEPOUT_HALF_PX = 36;

export function placeGeoLabels(
  candidates: readonly GeoLabelCandidate[],
  /** Container points of the ringed pins (selected + highlighted). */
  ringedPinPoints: readonly { x: number; y: number }[],
): GeoLabelCandidate[] {
  const placed: GeoLabelCandidate[] = [];
  const placedRects: GeoLabelRect[] = [];
  for (const candidate of candidates) {
    const rect = geoLabelRectFor(candidate.point, candidate.name);
    const underRingedPin = ringedPinPoints.some(
      (pin) =>
        rect.left < pin.x + RINGED_PIN_KEEPOUT_HALF_PX &&
        rect.right > pin.x - RINGED_PIN_KEEPOUT_HALF_PX &&
        rect.top < pin.y + RINGED_PIN_KEEPOUT_HALF_PX &&
        rect.bottom > pin.y - RINGED_PIN_KEEPOUT_HALF_PX,
    );
    if (underRingedPin) continue;
    // Same gap convention as the canvas text labels: 4px
    // horizontal, 2px vertical between neighbouring pills.
    const overlapsPlaced = placedRects.some(
      (other) =>
        rect.left < other.right + 4 &&
        rect.right > other.left - 4 &&
        rect.top < other.bottom + 2 &&
        rect.bottom > other.top - 2,
    );
    if (overlapsPlaced) continue;
    placed.push(candidate);
    placedRects.push(rect);
  }
  return placed;
}

