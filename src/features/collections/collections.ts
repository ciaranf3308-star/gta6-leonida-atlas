/**
 * The one Collections flow (v0.34.0) — pure helpers over GameDatabase.
 *
 * The rule for this module: plain text, no footnotes. Provenance stays
 * in the DATA MODEL (source + evidence per record); nothing here
 * renders a confidence, a citation, a reason essay or a "size
 * disputed" line. A card shows its picture, its name, and where it is
 * in plain text — that is the whole surface.
 */
import type { CollectibleItem, GameDatabase, PinReport } from '../../domain/game-db';
import { pinReportStatus } from '../completion/pin-report';

/** The row accounting (moved from the deleted Journal, unchanged):
 * the header says "18 sets, 480 cards" while the rows are the 480
 * checklist slots + 117 extra game-text tiers (62 filed under their
 * set, 55 with no set) + 17 other collectibles with no set (10
 * meditations, 5 magazines, 1 watch, 1 WAiNK scan). Pure, so tests
 * can pin the breakdown and the header can never drift from the
 * filter counts again: slots + extras + other === all. */
export interface CollectionCounts {
  /** Checklist rows in the view (the "All" filter count). */
  all: number;
  /** Every collected row, any kind — the "Found" filter count. */
  found: number;
  remaining: number;
  unpositioned: number;
  /** In-game checklist slots — the "480 cards". */
  slots: number;
  /** Checklist slots collected — the header's "N found". This is NOT
   * `found`: a collected meditation / magazine / watch is a row, not
   * a card, and must never move the "480 cards · N found" headline
   * (the v3 seed's migrated meditation did exactly that — header read
   * 1 found on a fresh restore with zero cards collected). */
  slotsFound: number;
  /** Extra game-text tiers, never checklist slots. */
  extras: number;
  /** Other collectibles with no set (meditations, magazines…). */
  other: number;
}

export function collectionCounts(db: GameDatabase | null): CollectionCounts {
  const zero: CollectionCounts = {
    all: 0,
    found: 0,
    remaining: 0,
    unpositioned: 0,
    slots: 0,
    slotsFound: 0,
    extras: 0,
    other: 0,
  };
  if (!db) return zero;
  const items = [...db.items.values()];
  return {
    all: items.length,
    found: items.filter((item) => db.completedItemIds.has(item.id)).length,
    remaining: items.filter((item) => !db.completedItemIds.has(item.id)).length,
    unpositioned: items.filter((item) => item.placement !== 'pinned').length,
    slots: items.filter((item) => item.checklistSlot).length,
    slotsFound: items.filter(
      (item) => item.checklistSlot && db.completedItemIds.has(item.id),
    ).length,
    extras: items.filter(
      (item) => !item.checklistSlot && item.kind === 'trading-card',
    ).length,
    other: items.filter(
      (item) => !item.checklistSlot && item.kind !== 'trading-card',
    ).length,
  };
}

export type CollectionFilter = 'all' | 'found' | 'remaining' | 'unpositioned';

export const COLLECTION_FILTERS: { id: CollectionFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'found', label: 'Found' },
  { id: 'remaining', label: 'Remaining' },
  { id: 'unpositioned', label: 'Unpositioned' },
];

export function itemMatchesCollectionFilter(
  item: CollectibleItem,
  found: boolean,
  filter: CollectionFilter,
): boolean {
  switch (filter) {
    case 'found':
      return found;
    case 'remaining':
      return !found;
    case 'unpositioned':
      return item.placement !== 'pinned';
    case 'all':
    default:
      return true;
  }
}

/**
 * Where the card is, in plain text — the whole point of the
 * Collections view (user, 2026-11-30: "the picture we scraped and
 * data online about their location in plain text so it helps me
 * locate").
 *
 * - Pinned: the host's name. Catalogue titles ARE the in-game
 *   address ("Starlet Motel, Historic Route 628, Kelly County" —
 *   catalogue.ts builds the title from inGameAddress), so the host
 *   name already reads as an address. The exact spot inside the host
 *   (spotDescription) is the second line.
 * - Area-known / unmapped: the area lead, else the spot description,
 *   else the first pickup's direction — whatever the guides actually
 *   say, in their words.
 * - Nothing published: null — the UI says so in one plain line, no
 *   reason essay.
 *
 * Opening a card IS the request for its location (the user asked for
 * plain text here); the map layers still stay off by default.
 */
export function locationTextForItem(
  db: GameDatabase,
  item: CollectibleItem,
): { place: string | null; spot: string | null } {
  const hostName = item.locationId
    ? (db.locations.get(item.locationId)?.name ?? null)
    : null;
  if (hostName) {
    return { place: hostName, spot: item.spotDescription };
  }
  const place = item.areaLead ?? null;
  const spot = item.spotDescription ?? item.pickups[0]?.direction ?? null;
  // One known line is the place line — never show an empty place with
  // a spot underneath it.
  if (!place && spot) return { place: spot, spot: null };
  return { place, spot };
}

/** The open "Not here" report for one item, if any — the undo for a
 * report lives ON the card it concerns (its detail shows "Pin
 * reported — tap to undo"), never in a separate fix-log list. */
export function openReportForItem(db: GameDatabase, itemId: string): PinReport | undefined {
  return db.pinReports.find(
    (report) => report.itemId === itemId && pinReportStatus(db, report) === 'open',
  );
}

/** Whether the card's pin can be reported "Not here" — only community
 * candidate pins (tag `fbrito-import`) are reportable; a verified host
 * position is not (pin-report.ts enforces the same rule at the write). */
export function canReportPin(db: GameDatabase, item: CollectibleItem): boolean {
  if (item.placement !== 'pinned' || !item.locationId) return false;
  const host = db.locations.get(item.locationId);
  return host?.tags.includes('fbrito-import') ?? false;
}

/**
 * The plain word for one item, used wherever the UI would otherwise
 * say "card" for something that is not one — a watch, a meditation
 * spot, a magazine, a scan. Cards keep "card".
 */
export function kindNoun(item: CollectibleItem): string {
  switch (item.kind) {
    case 'trading-card':
      return 'card';
    case 'watch':
      return 'watch';
    case 'meditation':
      return 'meditation spot';
    case 'magazine':
      return 'magazine';
    case 'waink-scan':
    case 'vehicle-scan':
      return 'scan';
    case 'flamingo':
      return 'flamingo';
    case 'underwater':
      return 'underwater discovery';
    case 'earbuds':
      return 'earbuds';
    case 'animal':
      return 'animal';
    case 'other':
    default:
      return 'item';
  }
}

/** The empty-picture slot, in the item's own words — a watch is never
 * called a card. "No published picture for this watch yet" /
 * "Add your own photo of the watch instead." */
export function emptyArtworkCopy(item: CollectibleItem): { title: string; hint: string } {
  const noun = kindNoun(item);
  return {
    title: `No published picture for this ${noun} yet`,
    hint: `Add your own photo of the ${noun} instead.`,
  };
}

/** The no-location line, in the item's own words. */
export function noSpotCopy(item: CollectibleItem): string {
  return `No spot published for this ${kindNoun(item)} yet.`;
}
