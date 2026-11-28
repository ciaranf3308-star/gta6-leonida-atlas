/**
 * The area grab list (v0.33 Lane D, step 6 — dream flow #2): every
 * grabbable thing in one area, as rows.
 *
 * A row is one collectible ITEM (a card slot, an extra game-text
 * tier, or a loot-joined item) — opportunities (gang-ops, bank jobs)
 * are actions at a place, not things to grab, so they are not here.
 * Rows follow the active filter: a pinned item shows only when its
 * place passes the current non-area filters (the likelyAreaPlaces
 * feed); a likely-area LOOT item shows only when its (unpositioned)
 * place is in that same feed; a likely-area CARD has no place at
 * all, so its layer decides (cards:<set> for a set card, any
 * cards:* for a set-less extra).
 *
 * - Pinned row: tap opens the pin dialog and centres the map
 *   (App's select does both — the place has a position).
 * - Likely-area row: no pin exists, so the row expands inline with
 *   the area lead / spot text and, when the slot is unmapped, its
 *   gap reason. Never a pin, never a centre.
 * A county works through the same subtree walk as a district — its
 * list is the whole county's grabbables (beats gtatown, whose county
 * tap only draws a boundary).
 */
import { CARD_GAP_REASONS, type CardGapReason } from '../../data/card-gap-reasons.generated';
import { subtreeAreaIds } from '../../domain/geography';
import type { CollectibleItem, GameDatabase, ItemKind } from '../../domain/game-db';
import { KIND_STYLES, type IconKey, type KindId } from './place-icons';

export interface GrabbableRow {
  item: CollectibleItem;
  /** 'card' for trading-card items, 'loot' for everything else. */
  kind: 'card' | 'loot';
  /** Icon for the row (Lane B taxonomy). */
  icon: IconKey;
  /** Row icon colour (Lane B taxonomy). */
  color: string;
  /** Type label: the set name for a card, the kind label otherwise. */
  typeLabel: string;
  /** Card variant / tier in brackets — e.g. 'gold', 'standard'. */
  tier: string | null;
  /** The positioned place to open, or null for a likely-area row. */
  placeId: string | null;
  /** True when there is no pin — the row expands inline instead. */
  likelyArea: boolean;
  found: boolean;
  gapReason: CardGapReason | null;
  /** Area lead / spot text for the inline expansion. */
  hint: string | null;
}

const KIND_LABELS: Record<ItemKind, string> = {
  'trading-card': 'Card',
  meditation: 'Meditation spot',
  magazine: 'Magazine',
  flamingo: 'Flamingo',
  'waink-scan': 'WAiNK scan',
  'vehicle-scan': 'Vehicle scan',
  animal: 'Animal',
  underwater: 'Underwater find',
  watch: 'Watch',
  earbuds: 'Earbuds',
  other: 'Loot',
};

const KIND_ICONS: Record<ItemKind, KindId> = {
  'trading-card': 'cards',
  meditation: 'meditations',
  magazine: 'magazines',
  flamingo: 'flamingos',
  'waink-scan': 'waink',
  'vehicle-scan': 'vehicles',
  animal: 'treasure',
  underwater: 'underwater',
  watch: 'watches',
  earbuds: 'treasure',
  other: 'loot-box',
};
export function grabbableInArea(
  db: GameDatabase,
  areaId: string,
  visiblePlaceIds: ReadonlySet<string>,
  visibleLayerIds: ReadonlySet<string>,
): GrabbableRow[] {
  const subtree = subtreeAreaIds(db.areas, areaId);
  const anyCardsLayerVisible = [...visibleLayerIds].some((id) => id.startsWith('cards:'));
  const rows: GrabbableRow[] = [];
  for (const item of db.items.values()) {
    if (!item.areaId || !subtree.has(item.areaId)) continue;
    const place = item.locationId ? db.locations.get(item.locationId) : undefined;
    const positioned = place?.position != null;
    if (positioned) {
      if (!visiblePlaceIds.has(item.locationId!)) continue;
    } else if (item.locationId) {
      // Likely-area LOOT row: its place has no position, but the
      // place is still in the filtered feed exactly when its layer
      // is on — so the feed gates it, like a pinned row.
      if (!visiblePlaceIds.has(item.locationId)) continue;
    } else {
      // Likely-area CARD row: no place at all, so the layer gate
      // decides — the same layers the map would show here.
      if (item.setId) {
        if (!visibleLayerIds.has(`cards:${item.setId}`)) continue;
      } else if (!anyCardsLayerVisible) {
        continue;
      }
    }
    const isCard = item.kind === 'trading-card';
    const setName = item.setId ? (db.sets.get(item.setId)?.name ?? null) : null;
    const style = KIND_STYLES[KIND_ICONS[item.kind]];
    rows.push({
      item,
      kind: isCard ? 'card' : 'loot',
      icon: style.icon,
      color: style.color,
      typeLabel: isCard ? (setName ?? 'Card') : KIND_LABELS[item.kind],
      tier: isCard ? (item.variant ?? null) : null,
      placeId: positioned ? item.locationId : null,
      likelyArea: !positioned,
      found: db.completedItemIds.has(item.id),
      gapReason: CARD_GAP_REASONS[item.id] ?? null,
      hint: item.areaLead ?? item.spotDescription ?? null,
    });
  }
  // Cards first, grouped by set; then loot — each group by name,
  // then variant, so a set reads as one block.
  rows.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'card' ? -1 : 1;
    if (a.typeLabel !== b.typeLabel) return a.typeLabel < b.typeLabel ? -1 : 1;
    if (a.item.name !== b.item.name) return a.item.name < b.item.name ? -1 : 1;
    return (a.tier ?? '').localeCompare(b.tier ?? '');
  });
  return rows;
}
