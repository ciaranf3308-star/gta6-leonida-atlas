/**
 * The collection selectors (DESIGN-ADDENDUM §3) — pure selectors
 * over the SAME CollectibleItem records and the SAME completion log
 * the collections view reads. No second database, no second
 * checklist: a set cover, its 480 checklist slots, and the sold join
 * are all derived here from `GameDatabase` + `PersonalItemState` rows.
 *
 * The two hard lines (§3.3) are enforced in code, not just in the
 * component: `albumArtwork` returns a silhouette for every
 * uncollected card even when a photo URL is handed to it, and there
 * is no code path anywhere in this module that produces a generated
 * card face — the face is a bundled gameplay screenshot, the
 * player's own photo, or the honest empty slot.
 */
import { setProgress, type CollectibleItem, type GameDatabase } from '../../domain/game-db';
import type { PersonalItemState } from '../../domain/album';

/** The 480 in-game checklist slots, in set order (the in-game
 * progress-menu order the player compares against). Non-slot
 * game-text variants are NOT slots and never appear here — the
 * collections view lists them under "Also in the game files". */
export function albumSlots(db: GameDatabase, setId: string): CollectibleItem[] {
  const set = db.sets.get(setId);
  if (!set) return [];
  return set.itemIds
    .map((id) => db.items.get(id))
    .filter((item): item is CollectibleItem => item !== undefined && item.checklistSlot);
}

/** The sold join: item ids with a live sale (`soldAt` set). A row
 * with `soldAt: null` is an undone sale — the audit trail, not a
 * sold card. */
export function soldIdsFromStates(states: readonly PersonalItemState[]): ReadonlySet<string> {
  return new Set(states.filter((state) => state.soldAt !== null).map((state) => state.itemId));
}

/** A set counts complete when all its checklistSlot items are
 * collected. Non-slot variants never block a set (§3.2). */
export function isSetComplete(db: GameDatabase, setId: string): boolean {
  const progress = setProgress(db, setId);
  return progress.total > 0 && progress.found === progress.total;
}

export type AlbumArtwork =
  | { kind: 'silhouette' }
  | { kind: 'empty' }
  | { kind: 'photo'; url: string }
  | {
      kind: 'bundled';
      /** Full asset URL (base-prefixed) for the face shown. */
      url: string;
      /** Full asset URL for the back, when a front+back pair exists. */
      backUrl: string | null;
      /** True when the only published picture is the back of the card. */
      backOnly: boolean;
      sourceTitle: string;
      sourceUrl: string;
    };

/**
 * What the card face shows (addendum §3.3, the two hard lines).
 *
 * - Uncollected: silhouette ONLY — name + silhouette, never artwork.
 *   A photo URL passed for an uncollected card is ignored on purpose:
 *   the artwork is the reveal, earned by finding the card. There is
 *   no branch that returns a photo for an uncollected card. Bundled
 *   art is held to the same line: a slot WITH bundled art still shows
 *   the silhouette until it is collected.
 * - Collected + the player's own photo: the photo, labelled as theirs.
 * - Collected + no photo + bundled art: the bundled picture — the
 *   front where one exists, else the back, labelled "Back of card"
 *   for a card (the item's own word for other kinds). Bundled art
 *   is a Rockstar-owned gameplay screenshot from a community guide,
 *   bundled under the owner's override; it is never presented as
 *   licensed or verified (the record's license says so).
 * - Collected + no photo + no bundled art: the honest empty slot —
 *   "No published picture for this item yet" (the item's own word
 *   for the kind — watch, meditation spot, magazine, scan — via
 *   emptyArtworkCopy in the Collections view). No fake face is ever
 *   generated: no AI illustration may decorate a card front, so this
 *   function has no such branch.
 */
export function albumArtwork(
  item: CollectibleItem,
  found: boolean,
  photoUrl: string | null,
): AlbumArtwork {
  if (!found) return { kind: 'silhouette' };
  if (photoUrl) return { kind: 'photo', url: photoUrl };
  const front = item.artwork.front;
  const back = item.artwork.back;
  if (front?.kind === 'bundled' || back?.kind === 'bundled') {
    const shown = front ?? back;
    if (!shown) return { kind: 'empty' };
    const base = import.meta.env.BASE_URL;
    return {
      kind: 'bundled',
      url: `${base}${shown.url}`,
      backUrl: front && back ? `${base}${back.url}` : null,
      backOnly: !front && !!back,
      sourceTitle: shown.sourceTitle,
      sourceUrl: shown.sourceUrl,
    };
  }
  return { kind: 'empty' };
}

/** Rarity frame treatment (§3.2, CSS only, no assets). The class is
 * applied ONLY to collected cards — an uncollected card never shows
 * a gold shimmer for a card the player does not have. */
export function rarityFrameClass(item: CollectibleItem): string {
  switch (item.rarity.tier) {
    case 'gold':
      return 'rarity-gold';
    case 'silver':
      return 'rarity-silver';
    case 'bronze':
      return 'rarity-bronze';
    case 'standard':
    default:
      return 'rarity-standard';
  }
}
