/**
 * The Vehicle Hub (v0.34.4 base models + Standouts phase 2) — a
 * top-level section inside Collections, beside Sets / Other
 * collectibles. NOT a bottom-nav tab.
 *
 * A browsable catalogue, not a spoiler set: every vehicle shows its
 * picture always (player photo > bundled > honest empty slot — no
 * silhouette gate), its name, and where to find it in the catalogue's
 * own plain words, never a guessed pin. Driven and Registered are one
 * tap each in the detail and fully independent — neither auto-ticks
 * the other, and neither touches the card completion counts.
 *
 * Base models and Standouts are two sections of one hub, never mixed
 * invisibly: the base section lists the 277 Progress-menu models by
 * category, the Standouts section lists the 281 one-off variants by
 * themed group, each with its own Driven / Registered counts. A
 * Standout detail names the base model it is built on ("Variant of
 * Bravado Banshee") instead of a category line.
 *
 * "Registered" means: you own it — registered in-game at Moses or a
 * Pay 'n' Spray, sitting in one of your garage slots. "Driven" is a
 * personal mark with no in-game counterpart. A model the catalogue
 * marks non-registerable shows "Can't be registered in-game" instead
 * of a working Registered toggle.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import type { PersonalItemState } from '../../domain/album';
import { VEHICLES } from '../../data/vehicles.generated';
import { setVehicleMark } from '../completion/record';
import {
  CAR_SUBCLASSES,
  STANDOUT_GROUPS,
  STANDOUT_TOTAL,
  VEHICLE_CATEGORIES,
  emptyVehicleArtworkCopy,
  filterStandouts,
  filterVehicles,
  findHubVehicle,
  isStandoutVehicle,
  isVehicleDriven,
  isVehicleRegistered,
  standoutCounts,
  vehicleArtwork,
  type HubVehicle,
  type VehicleCategory,
} from './vehicles';

const CATEGORY_LABELS: Record<VehicleCategory, string> = {
  cars: 'Cars',
  bikes: 'Bikes',
  watercraft: 'Watercraft',
  aircraft: 'Aircraft',
  service: 'Service',
};

function formatMoney(value: number | null): string | null {
  if (value === null) return null;
  return `$${value.toLocaleString('en-US')}`;
}

function VehicleThumb({ vehicle, photoUrl }: { vehicle: HubVehicle; photoUrl: string | null }) {
  const artwork = vehicleArtwork(vehicle, photoUrl);
  if (artwork.kind === 'empty') {
    return (
      <span className="vehicle-thumb-empty" aria-hidden="true">
        VICEWIRE
      </span>
    );
  }
  return (
    <img
      className="vehicle-thumb-img"
      src={artwork.url}
      alt=""
      aria-hidden="true"
      loading="lazy"
    />
  );
}

function VehicleRow({
  vehicle,
  state,
  photoUrl,
  onOpen,
}: {
  vehicle: HubVehicle;
  state: PersonalItemState | undefined;
  photoUrl: string | null;
  onOpen: (vehicle: HubVehicle) => void;
}) {
  const driven = isVehicleDriven(state);
  const registered = isVehicleRegistered(state);
  return (
    <li className={`collections-row ${driven || registered ? 'is-found' : ''}`}>
      <button
        type="button"
        className="collections-row-main"
        onClick={() => onOpen(vehicle)}
        aria-label={`${vehicle.name} — open vehicle`}
      >
        <span className="vehicle-thumb">
          <VehicleThumb vehicle={vehicle} photoUrl={photoUrl} />
        </span>
        <span className="collections-row-text">
          <span className="collections-row-name">
            {vehicle.name}
            {driven ? <span className="collections-row-found"> · Driven ✓</span> : null}
            {registered ? <span className="collections-row-found"> · Registered ✓</span> : null}
          </span>
          <span className="collections-location">{vehicle.whereToFind}</span>
        </span>
      </button>
    </li>
  );
}

function VehicleDetail({
  vehicle,
  state,
  photoUrl,
  busy,
  onToggle,
  onAddPhoto,
  onBack,
}: {
  vehicle: HubVehicle;
  state: PersonalItemState | undefined;
  photoUrl: string | null;
  busy: boolean;
  onToggle: (vehicle: HubVehicle, mark: 'driven' | 'registered') => void;
  onAddPhoto: (vehicle: HubVehicle) => void;
  onBack: () => void;
}) {
  const driven = isVehicleDriven(state);
  const registered = isVehicleRegistered(state);
  const artwork = vehicleArtwork(vehicle, photoUrl);
  // Base models carry the money facts; Standouts publish none — a
  // Standout detail shows its group, its base model, and its parked
  // spots instead. Nothing is invented for either kind.
  const subtitle = isStandoutVehicle(vehicle)
    ? `${vehicle.group} · Variant of ${vehicle.baseModelName}`
    : `${CATEGORY_LABELS[vehicle.category]} · ${vehicle.subClass}${
        vehicle.standoutCount > 0
          ? ` · ${vehicle.standoutCount} standout version${vehicle.standoutCount === 1 ? '' : 's'}`
          : ''
      }`;
  const facts = isStandoutVehicle(vehicle)
    ? [
        vehicle.parkedSpots !== null
          ? `Parked at ${vehicle.parkedSpots} spot${vehicle.parkedSpots === 1 ? '' : 's'}`
          : null,
      ].filter((part): part is string => part !== null)
    : [
        vehicle.registerable
          ? `Registration ${formatMoney(vehicle.registerCost) ?? 'price not published'}`
          : null,
        formatMoney(vehicle.sellValue)
          ? `Sells for ${formatMoney(vehicle.sellValue)}`
          : null,
      ].filter((part): part is string => part !== null);
  // The facts line carries the money, not the registerable verdict:
  // a non-registerable model already says "Can't be registered
  // in-game" where its toggle would be — repeating it here stutters.
  return (
    <div className="collections-detail">
      <button type="button" className="text-button collections-back" onClick={onBack}>
        ← Vehicles
      </button>
      <div className="vehicle-detail-face">
        {artwork.kind === 'empty' ? (
          <div className="album-art-empty">
            <span>{emptyVehicleArtworkCopy().title}</span>
            <small>{emptyVehicleArtworkCopy().hint}</small>
          </div>
        ) : artwork.kind === 'photo' ? (
          <img
            className="vehicle-detail-img"
            src={artwork.url}
            alt={`Your photo of the ${vehicle.name}`}
            loading="eager"
          />
        ) : (
          <img
            className="vehicle-detail-img"
            src={artwork.url}
            alt={`${vehicle.name}`}
            loading="eager"
          />
        )}
      </div>
      <h3 className="collections-detail-name">{vehicle.name}</h3>
      <p className="collections-detail-set">{subtitle}</p>
      <p className="collections-location collections-detail-location">{vehicle.whereToFind}</p>
      {facts.length > 0 && (
        <p className="collections-detail-set">{facts.join(' · ')}</p>
      )}
      {driven && <p className="collections-detail-found">Driven ✓</p>}
      {registered && <p className="collections-detail-found">Registered ✓ — yours, in a garage slot</p>}
      <div className="collections-detail-actions">
        <button
          type="button"
          className="button"
          disabled={busy}
          onClick={() => onToggle(vehicle, 'driven')}
          aria-label={`Mark ${vehicle.name} as ${driven ? 'not driven' : 'driven'}`}
        >
          {driven ? 'Unmark driven' : 'Mark driven'}
        </button>
        {vehicle.registerable ? (
          <button
            type="button"
            className="button"
            disabled={busy}
            onClick={() => onToggle(vehicle, 'registered')}
            aria-label={`Mark ${vehicle.name} as ${registered ? 'not registered' : 'registered'}`}
          >
            {registered ? 'Unmark registered' : 'Mark registered'}
          </button>
        ) : (
          <span className="vehicle-not-registerable">Can&apos;t be registered in-game</span>
        )}
        <button type="button" className="text-button" onClick={() => onAddPhoto(vehicle)}>
          {photoUrl ? 'Replace your photo' : 'Add your photo'}
        </button>
      </div>
      <p className="collections-detail-set">
        Registered means you own it — registered in-game at Moses or a Pay &apos;n&apos; Spray,
        sitting in one of your garage slots. Driven is your own mark, with no in-game
        counterpart.
      </p>
    </div>
  );
}

export function VehicleHub({
  states,
  photos,
  onVehicleStateChange,
  onAddPhoto,
}: {
  /** PersonalItemState rows for vehicles, keyed by vehicle id. */
  states: ReadonlyMap<string, PersonalItemState>;
  /** Player photos, keyed by vehicle id. */
  photos: ReadonlyMap<string, string>;
  onVehicleStateChange: (itemId: string, state: PersonalItemState | undefined) => void;
  onAddPhoto: (vehicle: HubVehicle) => void;
}) {
  const [section, setSection] = useState<'base' | 'standouts'>('base');
  const [category, setCategory] = useState<VehicleCategory>('cars');
  const [carSubClass, setCarSubClass] = useState<string | null>(null);
  const [standoutGroup, setStandoutGroup] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const sectionRef = useRef<HTMLDivElement>(null);
  // A detail opens at the top of the viewport: the detail lives
  // INSIDE the open Vehicles section (unlike the card detail, which
  // replaces the whole Collections section), so resetting the
  // scroller to 0 would show the sets at the top while the detail
  // sat below the fold — a tap with no visible change. Scroll the
  // hub itself into view instead, so the back button and the picture
  // are whole from the first frame. Going back touches nothing: no
  // list position is saved or restored.
  useLayoutEffect(() => {
    if (!selectedId) return;
    sectionRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
  }, [selectedId]);

  const vehicles = filterVehicles(category, category === 'cars' ? carSubClass : null);
  const standouts = filterStandouts(standoutGroup);
  const standoutHeader = standoutCounts([...states.values()]);
  // A selected vehicle stays findable even when its chip changes:
  // look it up in the whole catalogue, not just the filtered list.
  const selectedVehicle = selectedId ? findHubVehicle(selectedId) : undefined;

  async function toggleMark(vehicle: HubVehicle, mark: 'driven' | 'registered') {
    if (busyId) return;
    const state = states.get(vehicle.id);
    const on =
      mark === 'driven' ? !isVehicleDriven(state) : !isVehicleRegistered(state);
    setBusyId(vehicle.id);
    setError('');
    const result = await setVehicleMark({ itemId: vehicle.id, mark, on });
    setBusyId(null);
    if (result.ok) {
      onVehicleStateChange(vehicle.id, result.state);
    } else {
      setError(result.error ?? 'Could not save that — try again.');
    }
  }

  if (selectedVehicle) {
    return (
      <div className="vehicle-hub" ref={sectionRef}>
        <VehicleDetail
          key={selectedVehicle.id}
          vehicle={selectedVehicle}
          state={states.get(selectedVehicle.id)}
          photoUrl={photos.get(selectedVehicle.id) ?? null}
          busy={busyId === selectedVehicle.id}
          onToggle={(rowVehicle, mark) => void toggleMark(rowVehicle, mark)}
          onAddPhoto={onAddPhoto}
          onBack={() => setSelectedId(null)}
        />
        {error && (
          <p className="completion-error" role="alert">
            {error}{' '}
            <button
              type="button"
              className="completion-error-dismiss"
              onClick={() => setError('')}
            >
              Dismiss
            </button>
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="vehicle-hub" ref={sectionRef}>
      <div className="journal-filters" role="group" aria-label="Vehicle section">
        <button
          type="button"
          className={`journal-filter ${section === 'base' ? 'is-active' : ''}`}
          aria-pressed={section === 'base'}
          onClick={() => setSection('base')}
        >
          Base models · {VEHICLES.length}
        </button>
        <button
          type="button"
          className={`journal-filter ${section === 'standouts' ? 'is-active' : ''}`}
          aria-pressed={section === 'standouts'}
          onClick={() => setSection('standouts')}
        >
          Standouts · {STANDOUT_TOTAL}
        </button>
      </div>
      {section === 'base' ? (
        <>
          <div className="journal-filters" role="group" aria-label="Vehicle category">
            {VEHICLE_CATEGORIES.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`journal-filter ${category === option.id ? 'is-active' : ''}`}
                aria-pressed={category === option.id}
                onClick={() => {
                  setCategory(option.id);
                  setCarSubClass(null);
                }}
              >
                {option.label} ·{' '}
                {filterVehicles(option.id, null).length}
              </button>
            ))}
          </div>
          {category === 'cars' && (
            <div className="journal-filters" role="group" aria-label="Car class">
              <button
                type="button"
                className={`journal-filter ${carSubClass === null ? 'is-active' : ''}`}
                aria-pressed={carSubClass === null}
                onClick={() => setCarSubClass(null)}
              >
                All cars
              </button>
              {CAR_SUBCLASSES.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`journal-filter ${carSubClass === option.id ? 'is-active' : ''}`}
                  aria-pressed={carSubClass === option.id}
                  onClick={() => setCarSubClass(option.id)}
                >
                  {option.label} · {filterVehicles('cars', option.id).length}
                </button>
              ))}
            </div>
          )}
          {vehicles.length === 0 ? (
            <p className="empty-state">No vehicles in this class.</p>
          ) : (
            <ul className="collections-items">
              {vehicles.map((vehicle) => (
                <VehicleRow
                  key={vehicle.id}
                  vehicle={vehicle}
                  state={states.get(vehicle.id)}
                  photoUrl={photos.get(vehicle.id) ?? null}
                  onOpen={(rowVehicle) => setSelectedId(rowVehicle.id)}
                />
              ))}
            </ul>
          )}
        </>
      ) : (
        <>
          <p className="vehicle-standout-counts">
            {STANDOUT_TOTAL} standouts · {standoutHeader.driven} driven ·{' '}
            {standoutHeader.registered} registered
          </p>
          <div className="journal-filters" role="group" aria-label="Standout group">
            <button
              type="button"
              className={`journal-filter ${standoutGroup === null ? 'is-active' : ''}`}
              aria-pressed={standoutGroup === null}
              onClick={() => setStandoutGroup(null)}
            >
              All standouts
            </button>
            {STANDOUT_GROUPS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`journal-filter ${standoutGroup === option.id ? 'is-active' : ''}`}
                aria-pressed={standoutGroup === option.id}
                onClick={() => setStandoutGroup(option.id)}
              >
                {option.label} · {filterStandouts(option.id).length}
              </button>
            ))}
          </div>
          {standouts.length === 0 ? (
            <p className="empty-state">No standouts in this group.</p>
          ) : (
            <ul className="collections-items">
              {standouts.map((standout) => (
                <VehicleRow
                  key={standout.id}
                  vehicle={standout}
                  state={states.get(standout.id)}
                  photoUrl={photos.get(standout.id) ?? null}
                  onOpen={(rowVehicle) => setSelectedId(rowVehicle.id)}
                />
              ))}
            </ul>
          )}
        </>
      )}
      {error && (
        <p className="completion-error" role="alert">
          {error}{' '}
          <button
            type="button"
            className="completion-error-dismiss"
            onClick={() => setError('')}
          >
            Dismiss
          </button>
        </p>
      )}
    </div>
  );
}
