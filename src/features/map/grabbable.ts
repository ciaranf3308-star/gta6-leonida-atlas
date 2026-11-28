/**
 * The area grab list (v0.33 Lane D, step 6 — dream flow #2, fixed in
 * step 9): every grabbable thing in one area, as rows.
 *
 * A row is one collectible ITEM (a card slot, an extra game-text
 * tier, or a loot-joined item) — opportunities (gang-ops, bank jobs)
 * are actions at a place, not things to grab, so they are not here.
 *
 * THE LIST IS NOT GATED BY LAYER VISIBILITY. The district tap IS the
 * ask — the same standing rule as Ask ("if I have gyms off and ask
 * for a gym I'll take a gym"): tapping the district name asks for
 * that district, so the list shows EVERYTHING grabbable there, even
 * with every layer off. The step-6 build gated rows on the visible
 * feed, and the step-9 demo proved that dead on a clean map: Port
 * Gellhorn listed 0 rows with everything off, which contradicts the
 * flow's own words ("everything grabbable there"). The map still
 * follows layers — pins only draw when their layer is on — but the
 * list is the discovery surface and the map is the filtered surface.
 * What DOES filter the list: the "Remaining only" toggle on the
 * page itself (found rows ticked, hidden by the toggle). Collecting
 * an item updates its row in place (found tick) with no reload.
 *
 * - Pinned row: tap opens the pin dialog and centres the map
 *   (App's select does both — the place has a position). The tap is
 *   the consent to show that pin even when its layer is off.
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
export function grabbableInArea(db: GameDatabase, areaId: string): GrabbableRow[] {
  const subtree = subtreeAreaIds(db.areas, areaId);
  const rows: GrabbableRow[] = [];
  for (const item of db.items.values()) {
    if (!item.areaId || !subtree.has(item.areaId)) continue;
    const place = item.locationId ? db.locations.get(item.locationId) : undefined;
    const positioned = place?.position != null;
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
