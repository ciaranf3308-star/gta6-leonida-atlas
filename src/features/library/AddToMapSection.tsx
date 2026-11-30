/**
 * Add to the map (v0.34.0 — moved out of Sidebar.tsx so the new
 * Collections view can render it without an import cycle).
 *
 * Your own marks only — nothing here invents a place.
 */
import { Car, Dumbbell, Home, MapPinPlus } from 'lucide-react';
import { useMapStore, usePersistenceStore, useUiStore } from '../../stores/atlas';

export function AddToMapSection() {
  const ready = usePersistenceStore((s) => s.ready);
  function beginAdd(preset: 'marker' | 'workout' | 'breakable' | 'vehicle-loot') {
    useMapStore
      .getState()
      .setMarkerKindPreset(preset === 'marker' ? null : preset);
    useMapStore.getState().setEditor('create');
    useUiStore.getState().setNavTab('map');
  }
  return (
    <section className="add-section" aria-label="Add to the map">
      <h3>Add to the map</h3>
      <p className="panel-intro">
        Your own marks only — nothing here invents a place. Pick what you found, then tap
        the map to place it, or use the map centre.
      </p>
      <div className="add-options">
        <button type="button" className="button" disabled={!ready} onClick={() => beginAdd('marker')}>
          <MapPinPlus size={18} />
          <span>
            Add marker
            <small>A place or note of your own</small>
          </span>
        </button>
        <button type="button" className="button" onClick={() => beginAdd('workout')}>
          <Dumbbell size={18} />
          <span>
            Add workout spot
            <small>Free equipment — a bench, a deck, a bar</small>
          </span>
        </button>
        <button type="button" className="button" onClick={() => beginAdd('breakable')}>
          <Home size={18} />
          <span>
            Add breakable home
            <small>A house you can get into — dark blue on the map</small>
          </span>
        </button>
        <button type="button" className="button" onClick={() => beginAdd('vehicle-loot')}>
          <Car size={18} />
          <span>
            Add vehicle-loot spot
            <small>A safe, garage or bunker with a vehicle or code</small>
          </span>
        </button>
      </div>
    </section>
  );
}
