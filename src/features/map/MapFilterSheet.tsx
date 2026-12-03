/**
 * Contextual map-filter drawer (v0.32 step 5, rebuilt v0.33.9) —
 * filters only.
 *
 * v0.33.9 (user, 2026-11-30): the quick-filter pills are gone. The
 * filter is a full menu that slides out from the LEFT: one toggle
 * per distinct kind — all 42 in the taxonomy, each with its bespoke
 * icon, its name and its pin count — grouped into sections, with a
 * search box on top. The old bottom sheet (layer toggles by the
 * game's Map Index) became this drawer; the layer toggles survive
 * only for the layers no kind covers (Named regions, Community,
 * Interiors, Bank jobs, Gang ops, Unverified, My markers). The
 * narrowing toggles and the one-tap kill switch ride along, so this
 * is the ONE filter UI on the map. One exception (v0.34.4): the Areas
 * row at the bottom — the top-of-map area bar is gone, but the
 * name-based area jump is the one area navigation the map-tap path
 * cannot do, so it survives here as a single row that opens the
 * existing area search. The dead top-level pill does not come back.
 *
 * The drawer is a menu, not a full-screen filter page: ~320px wide
 * on a phone, full height, a sliver of map still visible on the
 * right, tap the scrim (or the X) to close. It slides in with a
 * 220ms transform; reduced motion kills the transition (map.css).
 * Picking a place closes it (one sheet at a time).
 */
import { useEffect, useRef, useState } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { useMapStore, useUiStore } from '../../stores/atlas';
import { useSearchSplitStore } from '../../stores/search-split';
import {
  PlaceIcon,
  iconKeyForLayer,
} from './place-icons';
import {
  activeFilterCount,
  isKindOn,
  KIND_LABELS,
  KIND_SECTIONS,
  KIND_STYLES,
  kindMatchesQuery,
  type KindId,
} from './kinds';
import {
  VENUE_TYPE_OPTIONS,
  type VenueType,
} from '../../domain/interiors';
import type { LayerDefinition } from '../../domain/types';

/** One layer toggle row — also used by the trading-card sets in Collections. */
export function LayerRow({ layer }: { layer: LayerDefinition }) {
  const layers = useMapStore((s) => s.layers);
  return (
    <div className="layer-row" key={layer.id}>
      <label>
        <input
          type="checkbox"
          checked={layer.visible}
          onChange={(e) =>
            useMapStore
              .getState()
              .setLayers(
                layers.map((l) =>
                  l.id === layer.id ? { ...l, visible: e.target.checked } : l,
                ),
              )
          }
        />
        <span
          className="layer-icon"
          style={{ background: layer.style.color }}
          aria-hidden="true"
        >
          <PlaceIcon icon={iconKeyForLayer(layer.id)} size={15} />
        </span>
        <span>
          {layer.name}
          {/* Step 4 (§6.5c): the map-filter sheet is filter toggles
            only — no per-layer statistics. */}
          <small>{layer.description}</small>
        </span>
      </label>
    </div>
  );
}

/** "Hide completed" is the master switch for hiding finished
 * places: on it hides found places (hideFound); off it also lifts
 * "Not found yet", which implies the same hiding. The checked
 * state reads both flags, so the toggle never claims completed
 * places are showing while "Not found yet" hides them. Pure, so
 * tests can pin the truth table. */
export function hideCompletedChecked(filters: {
  hideFound: boolean;
  remainingOnly: boolean;
}): boolean {
  return filters.hideFound || filters.remainingOnly;
}
/** "Narrow it down" — the narrowing filters that used to live on the
 * old filter bar. They live here as big toggle rows: Can go inside,
 * Interior houses, Lootable only, Not found yet, Saved only, My
 * markers only — plus the interior-type picker while an interiors
 * layer is on. Step 5: "Hide completed" leads the list — it hides
 * places you already found or finished (filters.hideFound, the same
 * flag Ask's retrieval mirrors when it leaves found places out).
 * Toggles carry no statistics. */
export function NarrowFilters() {
  const layers = useMapStore((s) => s.layers);
  const filters = useUiStore((s) => s.filters);
  const interiorsOn =
    layers.some((l) => l.id === 'interiors' && l.visible) ||
    layers.some((l) => l.id === 'breakable' && l.visible) ||
    filters.enterableOnly;
  function toggleFlag(
    key:
      | 'enterableOnly'
      | 'lootableOnly'
      | 'remainingOnly'
      | 'favoritesOnly'
      | 'personalOnly'
      | 'interiorHouseOnly',
  ) {
    const patch: Partial<typeof filters> = { [key]: !filters[key] };
    if (key === 'remainingOnly') patch.hideFound = !filters.remainingOnly;
    useUiStore.getState().setFilters(patch);
  }
  const toggles: {
    key:
      | 'enterableOnly'
      | 'lootableOnly'
      | 'remainingOnly'
      | 'favoritesOnly'
      | 'personalOnly'
      | 'interiorHouseOnly';
    label: string;
    hint: string;
  }[] = [
    { key: 'enterableOnly', label: 'Can go inside', hint: 'Only places with an interior' },
    { key: 'interiorHouseOnly', label: 'Interior houses', hint: 'Houses you can go inside' },
    { key: 'lootableOnly', label: 'Lootable only', hint: 'Only places you can loot' },
    { key: 'remainingOnly', label: 'Not found yet', hint: 'Hide places you already found' },
    { key: 'favoritesOnly', label: 'Saved only', hint: 'Only your saved places' },
    { key: 'personalOnly', label: 'My markers only', hint: 'Only your own markers' },
  ];
  // "Hide completed" is the master switch for hiding finished
  // places — see hideCompletedChecked above.
  const hideCompleted = hideCompletedChecked(filters);
  return (
    <section className="narrow-filters" aria-label="Narrow what shows">
      <h3>Narrow it down</h3>
      <button
        type="button"
        className={`narrow-row ${hideCompleted ? 'active' : ''}`}
        aria-pressed={hideCompleted}
        onClick={() => {
          if (hideCompleted) {
            useUiStore
              .getState()
              .setFilters({ hideFound: false, remainingOnly: false });
          } else {
            useUiStore.getState().setFilters({ hideFound: true });
          }
        }}
      >
        <span>
          <strong>Hide completed</strong>
          <small>Hide places you already found or finished</small>
        </span>
      </button>
      {toggles.map((toggle) => (
        <button
          key={toggle.key}
          type="button"
          className={`narrow-row ${filters[toggle.key] ? 'active' : ''}`}
          aria-pressed={filters[toggle.key]}
          onClick={() => toggleFlag(toggle.key)}
        >
          <span>
            <strong>{toggle.label}</strong>
            <small>{toggle.hint}</small>
          </span>
        </button>
      ))}
      {interiorsOn && (
        <label className="narrow-select">
          <span>Kind of interior</span>
          <select
            value={filters.venueType}
            onChange={(e) =>
              useUiStore
                .getState()
                .setFilters({ venueType: e.target.value as VenueType | 'all' })
            }
            aria-label="Show one kind of interior"
          >
            {VENUE_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value === 'all' ? 'All interiors' : option.label}
              </option>
            ))}
          </select>
        </label>
      )}
    </section>
  );
}

/** The layers no kind covers — they keep a layer row in the drawer. */
const UNKINDED_LAYER_IDS = [
  'regions',
  'community',
  'interiors',
  'loot-heists',
  'gang-op',
  'uncertain',
  'my-markers',
];

/** One kind toggle row: bespoke icon in the kind colour, name, pin count. */
function KindRow({
  kind,
  count,
  on,
}: {
  kind: KindId;
  count: number | undefined;
  on: boolean;
}) {
  const style = KIND_STYLES[kind];
  const hasNoPins = count === 0;
  return (
    <button
      type="button"
      className={`kind-row ${on ? 'is-on' : ''}`}
      aria-pressed={on}
      disabled={hasNoPins}
      aria-label={
        `${KIND_LABELS[kind]}` +
        (count !== undefined ? `, ${count} pin${count === 1 ? '' : 's'}` : '') +
        (hasNoPins ? ' — no pins yet' : '')
      }
      onClick={() => useMapStore.getState().setKindVisible(kind, !on)}
    >
      <span
        className="kind-icon"
        style={{ background: style.color }}
        aria-hidden="true"
      >
        <PlaceIcon icon={style.icon} size={15} />
      </span>
      <span className="kind-row-label">{KIND_LABELS[kind]}</span>
      {count !== undefined && (
        <span className="kind-row-count">{count.toLocaleString()}</span>
      )}
      <span className="kind-row-check" aria-hidden="true">
        {on ? '✓' : ''}
      </span>
    </button>
  );
}

/** One compact layer row for the unkinded layers: icon, name, total. */
function DrawerLayerRow({
  layer,
  total,
}: {
  layer: LayerDefinition;
  total: number;
}) {
  const layers = useMapStore((s) => s.layers);
  return (
    <button
      type="button"
      className={`kind-row ${layer.visible ? 'is-on' : ''}`}
      aria-pressed={layer.visible}
      aria-label={`${layer.name}, ${total} place${total === 1 ? '' : 's'}`}
      onClick={() =>
        useMapStore
          .getState()
          .setLayers(
            layers.map((l) =>
              l.id === layer.id ? { ...l, visible: !l.visible } : l,
            ),
          )
      }
    >
      <span
        className="kind-icon"
        style={{ background: layer.style.color }}
        aria-hidden="true"
      >
        <PlaceIcon icon={iconKeyForLayer(layer.id)} size={15} />
      </span>
      <span className="kind-row-label">{layer.name}</span>
      <span className="kind-row-count">{total.toLocaleString()}</span>
      <span className="kind-row-check" aria-hidden="true">
        {layer.visible ? '✓' : ''}
      </span>
    </button>
  );
}

// Re-exported so callers that already import it from the sheet keep
// working; the implementation lives in kinds.ts (pure, unit-tested).
export { kindMatchesQuery };

export default function MapFilterSheet({
  progress,
  kindCounts,
  onClose,
}: {
  /** Per-layer totals (from App) — only used to hide layer rows
   * with no verified places yet. */
  progress: readonly { layerId: string; total: number }[];
  /** Per-kind pin counts (from App) — catalogue metadata, never
   * locations. A kind with no count yet renders without one; a kind
   * with 0 pins renders disabled. Optional so the step-5 tests keep
   * rendering the sheet bare. */
  kindCounts?: ReadonlyMap<KindId, number>;
  onClose: () => void;
}) {
  const layers = useMapStore((s) => s.layers);
  const visibleKinds = useMapStore((s) => s.visibleKinds);
  const highlightIds = useMapStore((s) => s.highlightIds);
  const [query, setQuery] = useState('');
  // Slide-in: mount off-canvas, then open on the next frame; close
  // slides back out before onClose unmounts. Reduced motion kills
  // the transition (map.css) and the close is immediate.
  const [phase, setPhase] = useState<'entering' | 'open' | 'closing'>('entering');
  const closeTimer = useRef<number | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setPhase('open'));
    return () => {
      cancelAnimationFrame(frame);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, []);
  const requestClose = () => {
    if (phase === 'closing') return;
    setPhase('closing');
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closeTimer.current = window.setTimeout(onClose, reduced ? 0 : 220);
  };
  const activeCount = activeFilterCount(layers, visibleKinds);
  const totalById = new Map(progress.map((entry) => [entry.layerId, entry.total]));
  const ordered = [...layers].sort((a, b) => b.order - a.order);
  const unkindedLayers = ordered.filter(
    (layer) =>
      UNKINDED_LAYER_IDS.includes(layer.id) &&
      (layer.id === 'my-markers' || (totalById.get(layer.id) ?? 0) > 0),
  );
  const needle = query.trim().toLowerCase();
  const visibleSections = KIND_SECTIONS.map((section) => ({
    ...section,
    kinds: section.kinds.filter((kind) => kindMatchesQuery(kind, query)),
  })).filter((section) => section.kinds.length > 0);
  const visibleLayers = unkindedLayers.filter((layer) =>
    needle ? layer.name.toLowerCase().includes(needle) : true,
  );
  const nothingMatches =
    needle !== '' && visibleSections.length === 0 && visibleLayers.length === 0;
  return (
    <>
      <div
        className="map-filter-scrim"
        onClick={requestClose}
        aria-hidden="true"
      />
      <aside
        className={`map-filter-drawer ${phase === 'open' ? 'is-open' : ''} ${phase === 'closing' ? 'is-closing' : ''}`}
        aria-label="Map filters"
        role="dialog"
      >
        <header className="map-filter-head">
          <h2 className="panel-title">
            Map filters
            {activeCount > 0 && (
              <span className="map-filter-active-count">
                {activeCount} on
              </span>
            )}
          </h2>
          <button
            type="button"
            className="icon-button"
            aria-label="Close map filters"
            onClick={requestClose}
          >
            <X size={21} />
          </button>
        </header>
        <label className="filter-drawer-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a kind — hoops, shoes…"
            aria-label="Find a filter"
          />
          {query !== '' && (
            <button
              type="button"
              className="icon-button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <X size={16} />
            </button>
          )}
        </label>
        <div className="filter-drawer-actions" role="group" aria-label="Bulk filter actions">
          <button type="button" onClick={() => useMapStore.getState().setAllKinds(true)}>
            All on
          </button>
          <button type="button" onClick={() => useMapStore.getState().setAllKinds(false)}>
            All off
          </button>
          <button
            type="button"
            className="button"
            disabled={
              !layers.some((l) => l.visible && l.id !== 'my-markers') &&
              highlightIds.length === 0
            }
            onClick={() => {
              // The one-tap kill switch (v0.30.0): layers off AND the reveal
              // cleared. A revealed pin is visible with every layer off, so
              // turning the layers off alone would leave a pin on screen
              // after "everything" was turned off — the spoiler promise is
              // that one tap leaves zero markers. My markers are untouched.
              // setLayers also clears the kind filter (v0.33.9).
              const store = useMapStore.getState();
              store.setLayers(
                layers.map((l) =>
                  l.id === 'my-markers' ? l : { ...l, visible: false },
                ),
              );
              store.clearHighlights();
            }}
          >
            Turn everything off
          </button>
        </div>
        <div className="sidebar-content filter-drawer-body">
          {nothingMatches && (
            <p className="empty-state">
              Nothing matches “{query.trim()}” — try “hoops”, “shoes” or “cars”.
            </p>
          )}
          {visibleSections.map((section) => (
            <section
              className="layer-group-section"
              key={section.id}
              aria-label={section.label}
            >
              <h3 className="layer-group-title">{section.label}</h3>
              {section.kinds.map((kind) => (
                <KindRow
                  key={kind}
                  kind={kind}
                  count={kindCounts?.get(kind)}
                  on={isKindOn(kind, layers, visibleKinds)}
                />
              ))}
            </section>
          ))}
          {visibleLayers.length > 0 && (
            <section className="layer-group-section" aria-label="Layers">
              <h3 className="layer-group-title">Layers</h3>
              {visibleLayers.map((layer) => (
                <DrawerLayerRow
                  key={layer.id}
                  layer={layer}
                  total={totalById.get(layer.id) ?? 0}
                />
              ))}
            </section>
          )}
          <NarrowFilters />
          {/* Areas (v0.34.4): the top-of-map area bar is gone, but
            the name-based area jump is the one area navigation the
            map-tap path cannot do — a tap only reaches areas you
            can see. One row here opens the existing area search
            overlay (AreaSearch) via the existing selectArea path;
            the drawer slides out first, same as its own close. */}
          <section className="drawer-areas" aria-label="Areas">
            <h3 className="layer-group-title">Areas</h3>
            <button
              type="button"
              className="drawer-areas-row"
              onClick={() => {
                requestClose();
                useSearchSplitStore.getState().setAreaPageOpen(false);
                useSearchSplitStore.getState().setGeoOpen(true);
              }}
            >
              <MapPin size={15} aria-hidden="true" />
              <span>
                <strong>Search areas…</strong>
                <small>Jump to a county, city or town by name</small>
              </span>
            </button>
          </section>
        </div>
      </aside>
    </>
  );
}
