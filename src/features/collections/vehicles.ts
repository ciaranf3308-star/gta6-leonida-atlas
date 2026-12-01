/**
 * The Vehicle Hub (v0.34.3) — pure helpers over the vehicle catalogue
 * + PersonalItemState rows. No writes live here; the write path is
 * `setVehicleMark` in ../completion/record.ts.
 *
 * The hub is a browsable catalogue, not a spoiler set (COVERAGE.md
 * decision): pictures are ALWAYS visible — a player's own photo beats
 * bundled, bundled beats empty, shown as-is. There is no silhouette
 * gate here, unlike cards. Driven and Registered are personal marks
 * on PersonalItemState rows; they never touch CompletionRecord, so
 * the "480 cards · N found" headline cannot move.
 */
import type { PersonalItemState } from '../../domain/album';
import { VEHICLES, type Vehicle } from '../../data/vehicles.generated';
import { VEHICLE_ART } from '../../data/vehicle-art.generated';

export type VehicleCategory = Vehicle['category'];

export const VEHICLE_CATEGORIES: { id: VehicleCategory; label: string }[] = [
  { id: 'cars', label: 'Cars' },
  { id: 'bikes', label: 'Bikes' },
  { id: 'watercraft', label: 'Watercraft' },
  { id: 'aircraft', label: 'Aircraft' },
  { id: 'service', label: 'Service' },
];

/** Cars sub-class chips, in the order the hub shows them. The
 * catalogue's subClass slugs are the source of truth — see
 * hidden_files/vehicle-art/RESEARCH.md §2 for the counts. */
export const CAR_SUBCLASSES: { id: string; label: string }[] = [
  { id: 'sedan', label: 'Sedans' },
  { id: 'muscle', label: 'Muscle' },
  { id: 'suv', label: 'SUVs' },
  { id: 'coupe', label: 'Coupes' },
  { id: 'pickup', label: 'Pickups' },
  { id: 'van', label: 'Vans' },
  { id: 'sports', label: 'Sports' },
  { id: 'supercar', label: 'Supercars' },
  { id: 'off-road', label: 'Off-Road' },
];

export const VEHICLE_TOTAL = VEHICLES.length;

/** Live header counts: how many vehicles the player has driven, and
 * how many they own (registered). Only rows for vehicle ids count —
 * a card row can never carry these marks, but the prefix check keeps
 * the count honest even if a stray row ever does. */
export function vehicleCounts(states: readonly PersonalItemState[]): {
  driven: number;
  registered: number;
} {
  let driven = 0;
  let registered = 0;
  for (const state of states) {
    if (!state.itemId.startsWith('vehicle:')) continue;
    if (state.drivenAt != null) driven += 1;
    if (state.registeredAt != null) registered += 1;
  }
  return { driven, registered };
}

/** The personal-state rows for vehicles only, keyed by vehicle id. */
export function vehicleStateMap(
  states: readonly PersonalItemState[],
): ReadonlyMap<string, PersonalItemState> {
  const next = new Map<string, PersonalItemState>();
  for (const state of states) {
    if (state.itemId.startsWith('vehicle:')) next.set(state.itemId, state);
  }
  return next;
}

export function isVehicleDriven(state: PersonalItemState | undefined): boolean {
  return state?.drivenAt != null;
}

export function isVehicleRegistered(state: PersonalItemState | undefined): boolean {
  return state?.registeredAt != null;
}

/** The vehicles in one category, optionally narrowed to one
 * sub-class (Cars chips). Catalogue order throughout — the in-game
 * Progress-menu order the player compares against. */
export function filterVehicles(
  category: VehicleCategory,
  subClass: string | null,
): Vehicle[] {
  return VEHICLES.filter(
    (vehicle) =>
      vehicle.category === category && (subClass === null || vehicle.subClass === subClass),
  );
}

export type VehicleArtwork =
  | { kind: 'photo'; url: string }
  | { kind: 'bundled'; url: string; sourceTitle: string; sourceUrl: string }
  | { kind: 'empty' };

/**
 * What a vehicle's picture shows — always visible, no gate:
 * the player's own photo beats the bundled shot, the bundled shot
 * beats the honest empty slot. The bundled shot is a Rockstar-owned
 * gameplay screenshot bundled under the owner's override — never
 * licensed, never verified (the record's license says so).
 */
export function vehicleArtwork(vehicle: Vehicle, photoUrl: string | null): VehicleArtwork {
  if (photoUrl) return { kind: 'photo', url: photoUrl };
  const bundled = VEHICLE_ART[vehicle.id];
  if (bundled) {
    const base = import.meta.env.BASE_URL;
    return {
      kind: 'bundled',
      url: `${base}${bundled.url}`,
      sourceTitle: bundled.sourceTitle,
      sourceUrl: bundled.sourceUrl,
    };
  }
  return { kind: 'empty' };
}

/** The honest empty slot, in the vehicle's own words. Expected to be
 * unreachable — all 277 base models have a bundled picture — but a
 * vehicle with no published picture stays an empty slot, never a
 * generated stand-in. */
export function emptyVehicleArtworkCopy(): { title: string; hint: string } {
  return {
    title: 'No published picture for this vehicle yet',
    hint: 'Add your own photo of the vehicle instead.',
  };
}
