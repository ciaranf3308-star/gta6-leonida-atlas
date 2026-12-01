/**
 * The one Collections flow (v0.34.0) — sets → cards → card detail.
 *
 * This replaces the old three-way split (Journal list view + Album
 * view + Progress tab) that the user called a mess of redundant
 * screens (2026-11-30). One view, one job: collections, where they
 * are on the map. A card shows its picture, its name, and where it is
 * in plain text — no footnotes, no confidence, no citations, no
 * reason essays on any card. Provenance stays in the data model.
 *
 * What survives here, and only here: the scraped picture, the
 * plain-text location, Show on map, Mark found, Not here, set
 * completion counts, the per-set drive mode (map side, untouched),
 * Add from screenshot (photo attach), and the player's own places
 * (collapsed at the bottom, out of the card flow). The Progress tab
 * is gone: its dashboard (19-category reconciliation inputs,
 * Recorded/Reconciled/Estimated), the recent-activity log and the
 * per-layer rows are bookkeeping, not collecting — the counts live in
 * the header and the set rows. The matcher review list moved to
 * Settings ("Card suggestions") — it never dominates Collections
 * again. Undo for a mark lives on the card (uncheck); undo for a
 * "Not here" report lives on the card it concerns.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import './collections.css';
import '../album/album.css';
import {
  setFoundLabel,
  setProgress,
  type CollectibleItem,
  type GameDatabase,
} from '../../domain/game-db';
import { collectedRecordFor, completedPlaceIds } from '../completion/place-ids';
import { recordCompletion, saveItemNote, undoCompletion } from '../completion/record';
import { reportPinWrong, undoPinReport } from '../completion/pin-report';
import { useCompletionLogStore } from '../completion/log-store';
import { atlasRepository } from '../../db/repository';
import { albumArtwork, albumSlots, isSetComplete, rarityFrameClass } from '../album/album';
import { setPinnedCount } from '../map/set-drive';
import { KIND_STYLES, PlaceIcon, type IconKey } from '../map/place-icons';
import {
  COLLECTION_FILTERS,
  canReportPin,
  collectionCounts,
  emptyArtworkCopy,
  itemMatchesCollectionFilter,
  kindNoun,
  locationTextForItem,
  noSpotCopy,
  openReportForItem,
  type CollectionFilter,
} from './collections';
import { FindCardButton } from '../ask/FindCardButton';
import { SavedPlaces } from '../library/SavedPlaces';
import { AddToMapSection } from '../library/AddToMapSection';
import { ScreenshotMatchPanel } from '../album/ScreenshotMatchPanel';
import type { AlbumScreenshotPreset } from '../album/ScreenshotMatchPanel';
import { VehicleHub } from './Vehicles';
import { isVehicleItemId, vehicleCounts, type HubVehicle } from './vehicles';
import type { PersonalItemState } from '../../domain/album';

function formatFoundDate(at: string): string {
  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return at;
  return date.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Kind glyph for a non-card row thumb (meditations, magazines…).
 * Cards get their picture or silhouette instead. */
const KIND_ICONS: Partial<Record<CollectibleItem['kind'], IconKey>> = {
  meditation: 'lotus',
  magazine: 'magazine',
  flamingo: 'flamingo',
  'waink-scan': 'camera',
  'vehicle-scan': 'car',
  underwater: 'fish',
  watch: 'watch',
};

const KIND_COLORS: Partial<Record<CollectibleItem['kind'], string>> = {
  meditation: KIND_STYLES.meditations.color,
  magazine: KIND_STYLES.magazines.color,
  flamingo: KIND_STYLES.flamingos.color,
  'waink-scan': KIND_STYLES.waink.color,
  'vehicle-scan': KIND_STYLES.vehicles.color,
  underwater: KIND_STYLES.underwater.color,
  watch: KIND_STYLES.watches.color,
};

const OTHER_KIND_LABELS: Record<string, string> = {
  meditation: 'Meditation spots',
  magazine: 'Magazines, books & comics',
  flamingo: 'Cocaine flamingos',
  'waink-scan': 'WAiNK landmark scans',
  underwater: 'Underwater discoveries',
  watch: 'Watches',
  earbuds: 'Earbuds',
  'trading-card': 'Extra game-text tiers',
  other: 'Other collectibles',
};

function CardThumb({ item, db, photoUrl }: { item: CollectibleItem; db: GameDatabase; photoUrl: string | null }) {
  const found = db.completedItemIds.has(item.id);
  if (item.kind === 'trading-card') {
    const artwork = albumArtwork(item, found, photoUrl);
    if (artwork.kind === 'photo' || artwork.kind === 'bundled') {
      return (
        <img
          className="collections-thumb-img"
          src={artwork.url}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      );
    }
    return (
      <span className="collections-thumb-silhouette" aria-hidden="true">
        VICEWIRE
      </span>
    );
  }
  // A collected non-card item shows its bundled picture, like a card
  // does — the watch, a meditation spot, a magazine, a scan. An
  // uncollected one keeps its kind glyph; the picture is the reveal
  // (albumArtwork already holds the silhouette line for it).
  const artwork = albumArtwork(item, found, photoUrl);
  if (artwork.kind === 'photo' || artwork.kind === 'bundled') {
    return (
      <img
        className="collections-thumb-img"
        src={artwork.url}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
    );
  }
  const icon = KIND_ICONS[item.kind];
  const color = KIND_COLORS[item.kind] ?? '#5A6470';
  return (
    <span className="collections-thumb-kind" style={{ background: color }} aria-hidden="true">
      {icon ? <PlaceIcon icon={icon} size={22} /> : null}
    </span>
  );
}

function CardRow({
  item,
  db,
  photoUrl,
  busy,
  onToggle,
  onOpen,
}: {
  item: CollectibleItem;
  db: GameDatabase;
  photoUrl: string | null;
  busy: boolean;
  onToggle: (item: CollectibleItem) => void;
  onOpen: (item: CollectibleItem) => void;
}) {
  const found = db.completedItemIds.has(item.id);
  const location = locationTextForItem(db, item);
  return (
    <li className={`collections-row ${found ? 'is-found' : ''}`}>
      <button
        type="button"
        className="collections-row-main"
        onClick={() => onOpen(item)}
        aria-label={`${item.name}${item.variant ? ` (${item.variant})` : ''} — open ${kindNoun(item)}`}
      >
        <span className="collections-thumb">
          <CardThumb item={item} db={db} photoUrl={photoUrl} />
        </span>
        <span className="collections-row-text">
          <span className="collections-row-name">
            {item.name}
            {item.variant ? <small> · {item.variant}</small> : null}
            {found ? <span className="collections-row-found"> ✓</span> : null}
          </span>
          <span className="collections-location">
            {location.place ?? noSpotCopy(item)}
          </span>
          {location.spot && <span className="collections-location-spot">{location.spot}</span>}
        </span>
      </button>
      <label className="collections-row-check">
        <input
          type="checkbox"
          checked={found}
          disabled={busy}
          onChange={() => onToggle(item)}
          aria-label={`Mark ${item.name}${item.variant ? ` (${item.variant})` : ''} as ${found ? 'not collected' : 'collected'}`}
        />
        <span aria-hidden="true">{found ? '✓' : ''}</span>
      </label>
    </li>
  );
}

function CardDetail({
  item,
  db,
  photoUrl,
  note,
  busy,
  onToggle,
  onSelectPlace,
  onAddPhoto,
  onSaveNote,
  onBack,
}: {
  item: CollectibleItem;
  db: GameDatabase;
  photoUrl: string | null;
  note: string;
  busy: boolean;
  onToggle: (item: CollectibleItem) => void;
  onSelectPlace?: (locationId: string) => void;
  onAddPhoto: (item: CollectibleItem) => void;
  onSaveNote: (item: CollectibleItem, note: string) => Promise<boolean>;
  onBack: () => void;
}) {
  const found = db.completedItemIds.has(item.id);
  const [draft, setDraft] = useState(note);
  const [noteSaved, setNoteSaved] = useState(false);
  const [noteBusy, setNoteBusy] = useState(false);
  const [reportBusy, setReportBusy] = useState(false);
  const [detailError, setDetailError] = useState('');
  // Front/back flip for bundled art that has both sides. (Keyed by
  // item id at the call site, so the flip resets per card.)
  const [showBack, setShowBack] = useState(false);
  const artwork = albumArtwork(item, found, photoUrl);
  const record = found ? collectedRecordFor(db, item.id) : undefined;
  const location = locationTextForItem(db, item);
  const openReport = openReportForItem(db, item.id);
  const reportable = canReportPin(db, item);
  const set = item.setId ? db.sets.get(item.setId) : undefined;

  async function saveNote() {
    if (noteBusy) return;
    setNoteBusy(true);
    setNoteSaved(false);
    setDetailError('');
    const ok = await onSaveNote(item, draft);
    setNoteBusy(false);
    if (ok) setNoteSaved(true);
    else setDetailError('Could not save that note — try again.');
  }

  async function reportWrong() {
    if (!item.locationId || reportBusy) return;
    setReportBusy(true);
    setDetailError('');
    const result = await reportPinWrong({ itemId: item.id, pinId: item.locationId });
    setReportBusy(false);
    if (result.ok && result.db) {
      useCompletionLogStore.getState().applyDb(result.db);
    } else {
      setDetailError(result.error ?? 'Could not report that — try again.');
    }
  }

  async function undoReport() {
    if (!openReport || reportBusy) return;
    setReportBusy(true);
    setDetailError('');
    const result = await undoPinReport(openReport.id);
    setReportBusy(false);
    if (result.ok && result.db) {
      useCompletionLogStore.getState().applyDb(result.db);
    } else {
      setDetailError(result.error ?? 'Could not undo that — try again.');
    }
  }

  return (
    <div className="collections-detail">
      <button type="button" className="text-button collections-back" onClick={onBack}>
        ← {set ? set.name : 'Collections'}
      </button>
      <div
        className={`collections-detail-face ${found ? `is-found ${rarityFrameClass(item)}` : ''}`}
      >
        {artwork.kind === 'silhouette' ? (
          <div className="album-silhouette" aria-hidden="true">
            <span>VICEWIRE</span>
          </div>
        ) : artwork.kind === 'photo' ? (
          <img
            className="album-photo"
            src={artwork.url}
            alt={
              item.kind === 'trading-card'
                ? `Your photo of the ${item.name} card`
                : `Your photo of the ${item.name}`
            }
          />
        ) : artwork.kind === 'bundled' ? (
          <figure className="album-bundled">
            {/* v0.34.0: the detail picture is the point of the screen —
              load it eagerly. It shipped lazy, and under load the hero
              frame photographed empty twice (front after reload,
              back after the flip) while the bytes were fine. */}
            <img
              className="album-photo album-bundled-img"
              src={showBack && artwork.backUrl ? artwork.backUrl : artwork.url}
              alt={
                item.kind === 'trading-card'
                  ? `${item.name} card${artwork.backOnly || showBack ? ' — back view' : ''}`
                  : `${item.name}${artwork.backOnly || showBack ? ' — back view' : ''}`
              }
              loading="eager"
            />
            {artwork.backOnly ? (
              <figcaption className="album-bundled-caption">
                <span className="album-back-badge">Back of {kindNoun(item)}</span>
              </figcaption>
            ) : artwork.backUrl ? (
              <figcaption className="album-bundled-caption">
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setShowBack((current) => !current)}
                >
                  {showBack ? `Show front of ${kindNoun(item)}` : `Show back of ${kindNoun(item)}`}
                </button>
              </figcaption>
            ) : null}
          </figure>
        ) : (
          <div className="album-art-empty">
            <span>{emptyArtworkCopy(item).title}</span>
            <small>{emptyArtworkCopy(item).hint}</small>
          </div>
        )}
      </div>
      <h3 className="collections-detail-name">
        {item.name}
        {item.variant ? <small> · {item.variant}</small> : null}
      </h3>
      {set && (
        <p className="collections-detail-set">
          {set.name} · {setFoundLabel(db, set.id)}
        </p>
      )}
      <p className="collections-location collections-detail-location">
        {location.place ?? noSpotCopy(item)}
      </p>
      {location.spot && (
        <p className="collections-location-spot collections-detail-location">{location.spot}</p>
      )}
      {found && (
        <p className="collections-detail-found">
          Collected ✓{record ? ` · ${formatFoundDate(record.at)}` : ''}
        </p>
      )}
      <div className="collections-detail-actions">
        {item.locationId && onSelectPlace && (
          <button
            type="button"
            className="button"
            onClick={() => onSelectPlace(item.locationId!)}
          >
            Show on map
          </button>
        )}
        <button
          type="button"
          className="button"
          disabled={busy}
          onClick={() => onToggle(item)}
        >
          {found ? 'Unmark found' : 'Mark found'}
        </button>
        {!found && reportable && !openReport && (
          <button
            type="button"
            className="text-button"
            disabled={reportBusy}
            onClick={() => void reportWrong()}
          >
            {reportBusy ? 'Reporting…' : 'Not here — pin is wrong'}
          </button>
        )}
        {!found && openReport && (
          <button
            type="button"
            className="text-button"
            disabled={reportBusy}
            onClick={() => void undoReport()}
          >
            {reportBusy ? 'Undoing…' : 'Pin reported — tap to undo'}
          </button>
        )}
        <button type="button" className="text-button" onClick={() => onAddPhoto(item)}>
          {photoUrl ? 'Replace your photo' : 'Add your photo'}
        </button>
      </div>
      {detailError && (
        <p className="completion-error" role="alert">
          {detailError}
        </p>
      )}
      <label className="collections-note">
        Your note
        <textarea
          value={draft}
          maxLength={500}
          rows={2}
          placeholder="Where exactly? Anything to remember next time."
          onChange={(event) => {
            setDraft(event.target.value);
            setNoteSaved(false);
          }}
        />
      </label>
      <div className="collections-note-row">
        <button
          type="button"
          className="text-button"
          disabled={noteBusy || draft.trim() === note.trim()}
          onClick={() => void saveNote()}
        >
          {noteBusy ? 'Saving…' : 'Save note'}
        </button>
        {noteSaved && (
          <span className="completion-saved" role="status">
            Saved
          </span>
        )}
      </div>
      {!found && item.placement !== 'pinned' && <FindCardButton item={item} db={db} />}
    </div>
  );
}

export function Collections({
  db,
  onSelectPlace,
  onShowSetOnMap,
  onAddFromScreenshot,
  photosRefresh = 0,
  initialFilter = 'all',
  initialOpenSetId,
  initialSelectedItemId,
  /** Bump when the Collections tab is tapped while already active:
   * back to the set list from a card detail (the tab is the way
   * home — a re-tap that does nothing strands the player in the
   * detail with no list in reach). */
  resetSignal = 0,
}: {
  db: GameDatabase | null;
  onSelectPlace?: (locationId: string) => void;
  /** v0.33 Lane C: Collections → a set → "Show on map" starts a set drive. */
  onShowSetOnMap?: (setId: string) => void;
  onAddFromScreenshot?: (preset: AlbumScreenshotPreset) => void;
  /** Bump after a screenshot is attached so card photos reload. */
  photosRefresh?: number;
  initialFilter?: CollectionFilter;
  initialOpenSetId?: string;
  /** Test hook (and future deep-link target): open the card detail for
   * this item on first render. */
  initialSelectedItemId?: string;
  resetSignal?: number;
}) {
  const [filter, setFilter] = useState<CollectionFilter>(initialFilter);
  const [openSetId, setOpenSetId] = useState<string | null>(initialOpenSetId ?? null);
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedItemId ?? null);
  // A re-tap of the Collections tab drops back to the list. The ref
  // guard keeps the first render (and the test hook above) intact —
  // only a *change* in the signal clears the detail. The open set and
  // filter stay: the player returns to the list where they were.
  const resetSignalRef = useRef(resetSignal);
  useEffect(() => {
    if (resetSignalRef.current === resetSignal) return;
    resetSignalRef.current = resetSignal;
    setSelectedId(null);
  }, [resetSignal]);
  // A detail opens at the top: the list's scrollTop survives the
  // branch swap (the .sidebar-content scroller is the parent, not the
  // swapped child), clamped to the detail's shorter max — at 390x780
  // that hid the top ~39% of the picture behind the sticky header on
  // first open. Reset before paint so the picture is whole from the
  // first frame. Going back touches nothing: no list position is saved
  // or restored, today or after this change.
  const sectionRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!selectedId) return;
    const scroller = sectionRef.current?.closest('.sidebar-content');
    if (scroller instanceof HTMLElement) scroller.scrollTop = 0;
  }, [selectedId]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [photos, setPhotos] = useState<ReadonlyMap<string, string>>(new Map());
  const [notes, setNotes] = useState<ReadonlyMap<string, string>>(new Map());
  // Vehicle Hub (v0.34.4 base models + Standouts phase 2): the
  // player's Driven / Registered marks, keyed by vehicle id.
  // PersonalItemState rows, never completion records — the card
  // counts cannot move from here.
  const [vehicleStates, setVehicleStates] = useState<
    ReadonlyMap<string, PersonalItemState>
  >(new Map());
  const [matchOpen, setMatchOpen] = useState(false);
  const [matchPreset, setMatchPreset] = useState<AlbumScreenshotPreset | null>(null);
  const [matchRefresh, setMatchRefresh] = useState(0);

  async function loadPhotosAndNotes() {
    try {
      const screenshots = await atlasRepository.loadUserScreenshots();
      const linked = screenshots.filter((shot) => shot.itemId && shot.kind === 'card-front');
      const next = new Map<string, string>();
      for (const shot of linked) {
        const data = await atlasRepository.getScreenshotData(shot.id);
        if (data && shot.itemId) next.set(shot.itemId, data.dataUrl);
      }
      setPhotos(next);
    } catch {
      // Photos are the player's own attachments; collections work without them.
    }
    try {
      const states = await atlasRepository.loadPersonalItemStates();
      const next = new Map<string, string>();
      const vehicles = new Map<string, PersonalItemState>();
      for (const state of states) {
        if (state.note) next.set(state.itemId, state.note);
        if (isVehicleItemId(state.itemId)) vehicles.set(state.itemId, state);
      }
      setNotes(next);
      setVehicleStates(vehicles);
    } catch {
      // Notes and vehicle marks are the player's own state;
      // collections work without them.
    }
  }

  useEffect(() => {
    void loadPhotosAndNotes();
  }, [photosRefresh, matchRefresh]);

  function openScreenshotMatch(preset: AlbumScreenshotPreset) {
    if (onAddFromScreenshot) {
      onAddFromScreenshot(preset);
      return;
    }
    setMatchPreset(preset);
    setMatchOpen(true);
  }

  async function toggle(item: CollectibleItem) {
    if (!db || busyId) return;
    setBusyId(item.id);
    setError('');
    const found = db.completedItemIds.has(item.id);
    if (found) {
      const record = collectedRecordFor(db, item.id);
      if (!record) {
        setBusyId(null);
        setError(`Could not unmark "${item.name}" — its record is missing. Nothing was changed.`);
        return;
      }
      const result = await undoCompletion(record.id);
      setBusyId(null);
      if (result.ok && result.db) useCompletionLogStore.getState().applyDb(result.db);
      else setError(result.error ?? 'Could not save that — try again.');
      return;
    }
    const result = await recordCompletion({
      target: { type: 'item', id: item.id },
      verb: 'collected',
    });
    setBusyId(null);
    if (result.ok && result.db) useCompletionLogStore.getState().applyDb(result.db);
    else setError(result.error ?? 'Could not save that — try again.');
  }

  async function saveNote(item: CollectibleItem, note: string): Promise<boolean> {
    const result = await saveItemNote({ itemId: item.id, note });
    if (!result.ok) return false;
    setNotes((prev) => {
      const next = new Map(prev);
      if (note.trim() === '') next.delete(item.id);
      else next.set(item.id, note.trim());
      return next;
    });
    return true;
  }

  function handleVehicleStateChange(itemId: string, state: PersonalItemState | undefined) {
    setVehicleStates((prev) => {
      const next = new Map(prev);
      if (state) next.set(itemId, state);
      else next.delete(itemId);
      return next;
    });
  }

  /** A vehicle photo is a photo-only attach: no card match runs for
   * it, and the panel says so (photoOnly preset). */
  function openVehiclePhoto(vehicle: HubVehicle) {
    openScreenshotMatch({
      itemId: vehicle.id,
      kind: 'card-front',
      photoOnly: true,
      itemLabel: vehicle.name,
    });
  }

  if (!db) {
    return (
      <section className="collections" aria-label="Collections">
        <h3>Collections</h3>
        <p className="empty-state">Collections load with the map…</p>
      </section>
    );
  }

  const counts = collectionCounts(db);
  const hubCounts = vehicleCounts([...vehicleStates.values()]);
  const sets = [...db.sets.values()];
  const selectedItem = selectedId ? db.items.get(selectedId) : undefined;

  if (selectedItem) {
    return (
      <section className="collections" aria-label="Collections" ref={sectionRef}>
        <CardDetail
          key={selectedItem.id}
          item={selectedItem}
          db={db}
          photoUrl={photos.get(selectedItem.id) ?? null}
          note={notes.get(selectedItem.id) ?? ''}
          busy={busyId === selectedItem.id}
          onToggle={(rowItem) => void toggle(rowItem)}
          onSelectPlace={onSelectPlace}
          onAddPhoto={(rowItem) =>
            openScreenshotMatch({ setId: rowItem.setId ?? undefined, itemId: rowItem.id, kind: 'card-front' })
          }
          onSaveNote={saveNote}
          onBack={() => setSelectedId(null)}
        />
        <ScreenshotMatchPanel
          db={db}
          open={matchOpen}
          preset={matchPreset}
          onClose={() => setMatchOpen(false)}
          onApplied={() => setMatchRefresh((current) => current + 1)}
          onPhotoSaved={() => setMatchRefresh((current) => current + 1)}
        />
        {error && (
          <p className="completion-error" role="alert">
            {error}{' '}
            <button type="button" className="completion-error-dismiss" onClick={() => setError('')}>
              Dismiss
            </button>
          </p>
        )}
      </section>
    );
  }

  const otherItems = [...db.items.values()].filter((item) => item.setId === null);
  const otherByKind = new Map<string, CollectibleItem[]>();
  for (const item of otherItems) {
    const list = otherByKind.get(item.kind) ?? [];
    otherByKind.set(item.kind, [...list, item]);
  }

  return (
    <section className="collections" aria-label="Collections">
      <h3>Collections</h3>
      <p className="panel-intro">
        {sets.length} sets · {counts.slots} cards · {counts.slotsFound} found
      </p>
      <div className="journal-filters" role="group" aria-label="Filter collections">
        {COLLECTION_FILTERS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`journal-filter ${filter === option.id ? 'is-active' : ''}`}
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {option.label} · {counts[option.id]}
          </button>
        ))}
      </div>
      <div className="collections-actions">
        <button
          type="button"
          className="button"
          onClick={() => openScreenshotMatch({ kind: 'card-front' })}
        >
          Add from screenshot
        </button>
      </div>
      <ScreenshotMatchPanel
        db={db}
        open={matchOpen}
        preset={matchPreset}
        onClose={() => setMatchOpen(false)}
        onApplied={() => setMatchRefresh((current) => current + 1)}
        onPhotoSaved={() => setMatchRefresh((current) => current + 1)}
      />
      {sets.map((set) => {
        const progress = setProgress(db, set.id);
        const complete = isSetComplete(db, set.id);
        const slots = albumSlots(db, set.id);
        const visible = slots.filter((item) =>
          itemMatchesCollectionFilter(item, db.completedItemIds.has(item.id), filter),
        );
        const extras = [...db.items.values()]
          .filter((item) => item.setId === set.id && !item.checklistSlot)
          .filter((item) =>
            itemMatchesCollectionFilter(item, db.completedItemIds.has(item.id), filter),
          );
        const open = openSetId === set.id;
        return (
          <details
            className="layer-group collections-set"
            key={set.id}
            open={open || undefined}
            onToggle={(event) => {
              const details = event.currentTarget;
              if (details.open) setOpenSetId(set.id);
              else if (openSetId === set.id) setOpenSetId(null);
            }}
          >
            <summary>
              <span className="collections-set-name">{set.name}</span>
              <span className="collections-set-count">
                {setFoundLabel(db, set.id)}
                {complete ? ' · Complete ✓' : ''}
              </span>
              <span
                className="collections-set-bar"
                aria-hidden="true"
                style={{ '--collections-progress': `${progress.total === 0 ? 0 : Math.round((progress.found / progress.total) * 100)}%` } as CSSProperties}
              />
            </summary>
            {onShowSetOnMap && (
              <div className="collections-set-drive">
                <span>
                  {setPinnedCount(db, set.id).pinned} pinned of {set.size} — drive this set on
                  the map
                </span>
                <button
                  type="button"
                  className="button"
                  onClick={() => onShowSetOnMap(set.id)}
                  aria-label={`Show only the ${set.name} cards on the map`}
                >
                  Show on map
                </button>
              </div>
            )}
            {visible.length === 0 && extras.length === 0 ? (
              <p className="empty-state">Nothing in this set matches this filter.</p>
            ) : (
              <ul className="collections-items">
                {visible.map((item) => (
                  <CardRow
                    key={item.id}
                    item={item}
                    db={db}
                    photoUrl={photos.get(item.id) ?? null}
                    busy={busyId === item.id}
                    onToggle={(rowItem) => void toggle(rowItem)}
                    onOpen={(rowItem) => setSelectedId(rowItem.id)}
                  />
                ))}
              </ul>
            )}
            {extras.length > 0 && (
              <details className="journal-extras">
                <summary>
                  Also in the game files ({extras.length}) — not checklist slots, never counted
                </summary>
                <ul className="collections-items">
                  {extras.map((item) => (
                    <CardRow
                      key={item.id}
                      item={item}
                      db={db}
                      photoUrl={photos.get(item.id) ?? null}
                      busy={busyId === item.id}
                      onToggle={(rowItem) => void toggle(rowItem)}
                      onOpen={(rowItem) => setSelectedId(rowItem.id)}
                    />
                  ))}
                </ul>
              </details>
            )}
          </details>
        );
      })}
      {otherByKind.size > 0 && (
        <>
          <div className="section-label">Other collectibles</div>
          {[...otherByKind.entries()].map(([kind, items]) => {
            const visible = items.filter((item) =>
              itemMatchesCollectionFilter(item, db.completedItemIds.has(item.id), filter),
            );
            const foundCount = items.filter((item) =>
              db.completedItemIds.has(item.id),
            ).length;
            return (
              <details className="layer-group collections-set" key={kind}>
                <summary>
                  <span className="collections-set-name">
                    {OTHER_KIND_LABELS[kind] ?? kind}
                  </span>
                  <span className="collections-set-count">
                    {foundCount} / {items.length} found
                  </span>
                </summary>
                {visible.length === 0 ? (
                  <p className="empty-state">Nothing here matches this filter.</p>
                ) : (
                  <ul className="collections-items">
                    {visible.map((item) => (
                      <CardRow
                        key={item.id}
                        item={item}
                        db={db}
                        photoUrl={photos.get(item.id) ?? null}
                        busy={busyId === item.id}
                        onToggle={(rowItem) => void toggle(rowItem)}
                        onOpen={(rowItem) => setSelectedId(rowItem.id)}
                      />
                    ))}
                  </ul>
                )}
              </details>
            );
          })}
        </>
      )}
      <details className="layer-group collections-set">
        <summary>
          <span className="collections-set-name">Vehicles</span>
          <span className="collections-set-count collections-set-count--wrap">
            277 vehicles · {hubCounts.driven} driven · {hubCounts.registered} registered
          </span>
        </summary>
        <VehicleHub
          states={vehicleStates}
          photos={photos}
          onVehicleStateChange={handleVehicleStateChange}
          onAddPhoto={openVehiclePhoto}
        />
      </details>
      <details className="layer-group collections-your-places">
        <summary>Your places</summary>
        <SavedPlaces foundIds={completedPlaceIds(db)} />
        <AddToMapSection />
      </details>
      {error && (
        <p className="completion-error" role="alert">
          {error}{' '}
          <button type="button" className="completion-error-dismiss" onClick={() => setError('')}>
            Dismiss
          </button>
        </p>
      )}
    </section>
  );
}
