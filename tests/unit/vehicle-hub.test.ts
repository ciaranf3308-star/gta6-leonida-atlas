import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { AtlasDatabase } from '../../src/db/repository';
import { parseBackupV4, parsePersonalItemState } from '../../src/db/backup';
import { setVehicleMark } from '../../src/features/completion/record';
import { VEHICLES, type Vehicle } from '../../src/data/vehicles.generated';
import { STANDOUTS, STANDOUT_TOTAL } from '../../src/data/standouts.generated';
import {
  CAR_SUBCLASSES,
  STANDOUT_GROUPS,
  VEHICLE_TOTAL,
  filterStandouts,
  filterVehicles,
  isVehicleDriven,
  isVehicleRegistered,
  standoutCounts,
  vehicleArtwork,
  vehicleCounts,
} from '../../src/features/collections/vehicles';

const drivenVehicle = VEHICLES.find((vehicle) => vehicle.registerable)!;
const nonRegisterable = VEHICLES.find((vehicle) => !vehicle.registerable)!;
const drivenStandout = STANDOUTS.find((standout) => standout.registerable)!;
const nonRegisterableStandout = STANDOUTS.find((standout) => !standout.registerable)!;

describe('Vehicle Hub catalogue (v0.34.4)', () => {
  it('holds 277 base models in the published category split', () => {
    expect(VEHICLE_TOTAL).toBe(277);
    expect(filterVehicles('cars', null)).toHaveLength(157);
    expect(filterVehicles('bikes', null)).toHaveLength(29);
    expect(filterVehicles('watercraft', null)).toHaveLength(28);
    expect(filterVehicles('aircraft', null)).toHaveLength(16);
    expect(filterVehicles('service', null)).toHaveLength(47);
  });

  it('splits Cars into the nine published sub-classes', () => {
    const expected: Record<string, number> = {
      sedan: 29,
      muscle: 26,
      suv: 23,
      coupe: 18,
      pickup: 17,
      van: 14,
      sports: 13,
      supercar: 9,
      'off-road': 8,
    };
    expect(CAR_SUBCLASSES.map((option) => option.id)).toEqual([
      'sedan',
      'muscle',
      'suv',
      'coupe',
      'pickup',
      'van',
      'sports',
      'supercar',
      'off-road',
    ]);
    for (const [subClass, count] of Object.entries(expected)) {
      expect(filterVehicles('cars', subClass)).toHaveLength(count);
    }
  });

  it('marks 247 models registerable and 30 not', () => {
    expect(VEHICLES.filter((vehicle) => vehicle.registerable)).toHaveLength(247);
    expect(VEHICLES.filter((vehicle) => !vehicle.registerable)).toHaveLength(30);
  });

  it('counts Driven and Registered independently, vehicles only', () => {
    expect(
      vehicleCounts([
        { itemId: drivenVehicle.id, soldAt: null, drivenAt: '2026-12-01T10:00:00.000Z' },
        { itemId: nonRegisterable.id, soldAt: null, drivenAt: '2026-12-01T10:00:00.000Z', registeredAt: '2026-12-01T10:00:00.000Z' },
        // A card row can never carry these marks — and even a stray
        // one must not move the vehicle counts.
        { itemId: 'card-checklist:foo:bar:standard', soldAt: null, drivenAt: '2026-12-01T10:00:00.000Z' },
      ]),
    ).toEqual({ driven: 2, registered: 1 });
    expect(vehicleCounts([])).toEqual({ driven: 0, registered: 0 });
  });

  it('shows the picture always: photo beats bundled, bundled beats empty', () => {
    const bundled = vehicleArtwork(drivenVehicle, null);
    expect(bundled.kind).toBe('bundled');
    if (bundled.kind === 'bundled') {
      expect(bundled.url).toContain('assets/vehicles/');
      expect(bundled.url).toContain(drivenVehicle.id.replace('vehicle:', ''));
    }
    expect(vehicleArtwork(drivenVehicle, 'blob:player-photo')).toEqual({
      kind: 'photo',
      url: 'blob:player-photo',
    });
    // There is no silhouette branch for vehicles: the artwork is the
    // reveal for cards, but vehicles are a browsable catalogue.
    const noArt: Vehicle = { ...drivenVehicle, id: 'vehicle:no-such-model' };
    expect(vehicleArtwork(noArt, null)).toEqual({ kind: 'empty' });
  });
});

describe('parsePersonalItemState — drivenAt / registeredAt (v0.34.4)', () => {
  it('round-trips both marks and drops unknown keys', () => {
    const parsed = parsePersonalItemState({
      itemId: drivenVehicle.id,
      soldAt: null,
      drivenAt: '2026-12-01T10:00:00.000Z',
      registeredAt: '2026-12-01T11:00:00.000Z',
      apiKey: 'must-never-survive',
    });
    expect(parsed).toEqual({
      itemId: drivenVehicle.id,
      soldAt: null,
      drivenAt: '2026-12-01T10:00:00.000Z',
      registeredAt: '2026-12-01T11:00:00.000Z',
    });
  });

  it('reads an old row with neither mark as "never", never an error', () => {
    expect(
      parsePersonalItemState({ itemId: drivenVehicle.id, soldAt: '2026-11-30T09:00:00.000Z' }),
    ).toEqual({ itemId: drivenVehicle.id, soldAt: '2026-11-30T09:00:00.000Z' });
  });

  it('rejects a bad drivenAt timestamp instead of trusting it', () => {
    expect(() =>
      parsePersonalItemState({ itemId: drivenVehicle.id, soldAt: null, drivenAt: 'yesterday' }),
    ).toThrow();
  });

  it('carries both marks through a v4 backup parse', () => {
    const backup = parseBackupV4({
      format: 'leonida-atlas',
      version: 4,
      exportedAt: '2026-12-01T12:00:00.000Z',
      markers: [],
      favorites: [],
      notes: [],
      collections: [],
      visited: [],
      explored: [],
      placeTags: [],
      preferences: { reducedMotion: false, showLabels: true, clusterMarkers: true },
      aiCategories: [],
      aiIndexJob: {
        status: 'idle',
        attemptedPlaceIds: [],
        resolverVersion: 1,
        updatedAt: '2026-12-01T12:00:00.000Z',
      },
      completionRecords: [],
      reconciliation: [],
      enrichments: [],
      corrections: [],
      personalItemState: [
        {
          itemId: drivenVehicle.id,
          soldAt: null,
          drivenAt: '2026-12-01T10:00:00.000Z',
          registeredAt: '2026-12-01T11:00:00.000Z',
        },
      ],
      cardMatches: [],
      matcherAttempts: [],
      matcherRejections: [],
      pinReports: [],
    });
    expect(backup.personalItemState).toEqual([
      {
        itemId: drivenVehicle.id,
        soldAt: null,
        drivenAt: '2026-12-01T10:00:00.000Z',
        registeredAt: '2026-12-01T11:00:00.000Z',
      },
    ]);
  });
});

describe('Standout catalogue (phase 2)', () => {
  it('holds 281 variants in the 25 published themed groups', () => {
    expect(STANDOUT_TOTAL).toBe(281);
    expect(STANDOUTS).toHaveLength(281);
    expect(STANDOUT_GROUPS.map((option) => option.id)).toEqual([
      'Ultra-Luxe',
      'Street Racer',
      'Stock Car',
      'Race Bikes',
      'Demolition Derby',
      'Mudder',
      'Donks',
      'Lowriders',
      'Hot Rods',
      'Ripped & Shredded',
      'Retro',
      'All-Terrain',
      'DriveShaft Famous',
      'Chopper',
      'Topper',
      'Blinged Up',
      'Girlypop',
      'Patriot',
      'Swamp Style',
      'Leonida Man',
      'Fine Art',
      'Law & Order',
      'Clout Chaser',
      'Pedal Power',
      'Throwback',
    ]);
    const expected: Record<string, number> = {
      'Ultra-Luxe': 19,
      'Street Racer': 17,
      'Stock Car': 7,
      'Race Bikes': 11,
      'Demolition Derby': 6,
      Mudder: 6,
      Donks: 5,
      Lowriders: 5,
      'Hot Rods': 10,
      'Ripped & Shredded': 13,
      Retro: 20,
      'All-Terrain': 17,
      'DriveShaft Famous': 8,
      Chopper: 7,
      Topper: 6,
      'Blinged Up': 15,
      Girlypop: 16,
      Patriot: 12,
      'Swamp Style': 10,
      'Leonida Man': 30,
      'Fine Art': 17,
      'Law & Order': 5,
      'Clout Chaser': 8,
      'Pedal Power': 6,
      Throwback: 5,
    };
    for (const [group, count] of Object.entries(expected)) {
      expect(filterStandouts(group)).toHaveLength(count);
    }
    expect(filterStandouts(null)).toHaveLength(281);
  });

  it('links every Standout to a base model that exists', () => {
    const baseIds = new Set(VEHICLES.map((vehicle) => vehicle.id));
    for (const standout of STANDOUTS) {
      expect(standout.baseModelId).not.toBeNull();
      expect(baseIds.has(standout.baseModelId!)).toBe(true);
      expect(standout.whereToFind.length).toBeGreaterThan(0);
      expect(standout.parkedSpots === null || standout.parkedSpots >= 1).toBe(true);
    }
    expect(new Set(STANDOUTS.map((standout) => standout.id)).size).toBe(281);
  });

  it('marks 266 Standouts registerable and 15 not (page-stated)', () => {
    expect(STANDOUTS.filter((standout) => standout.registerable)).toHaveLength(266);
    expect(STANDOUTS.filter((standout) => !standout.registerable)).toHaveLength(15);
    // Every non-registerable Standout is a variant of a
    // non-registerable base — the page fact and the base agree.
    const baseById = new Map(VEHICLES.map((vehicle) => [vehicle.id, vehicle]));
    for (const standout of STANDOUTS.filter((item) => !item.registerable)) {
      expect(baseById.get(standout.baseModelId!)!.registerable).toBe(false);
    }
  });

  it('counts Standout marks separately from base-model marks', () => {
    expect(
      standoutCounts([
        { itemId: drivenStandout.id, soldAt: null, drivenAt: '2026-12-01T10:00:00.000Z' },
        { itemId: drivenVehicle.id, soldAt: null, drivenAt: '2026-12-01T10:00:00.000Z' },
        { itemId: nonRegisterableStandout.id, soldAt: null, registeredAt: '2026-12-01T10:00:00.000Z' },
      ]),
    ).toEqual({ driven: 1, registered: 1 });
    // And the base counts never move from a Standout row.
    expect(
      vehicleCounts([
        { itemId: drivenStandout.id, soldAt: null, drivenAt: '2026-12-01T10:00:00.000Z' },
        { itemId: drivenStandout.id, soldAt: null, registeredAt: '2026-12-01T10:00:00.000Z' },
      ]),
    ).toEqual({ driven: 0, registered: 0 });
    expect(standoutCounts([])).toEqual({ driven: 0, registered: 0 });
  });

  it('shows the Standout picture always: photo beats bundled, bundled beats empty', () => {
    const bundled = vehicleArtwork(drivenStandout, null);
    expect(bundled.kind).toBe('bundled');
    if (bundled.kind === 'bundled') {
      expect(bundled.url).toContain('assets/vehicles/');
      expect(bundled.url).toContain(drivenStandout.id.replace('standout:', ''));
    }
    expect(vehicleArtwork(drivenStandout, 'blob:player-photo')).toEqual({
      kind: 'photo',
      url: 'blob:player-photo',
    });
    const noArt = { ...drivenStandout, id: 'standout:no-such-variant' };
    expect(vehicleArtwork(noArt, null)).toEqual({ kind: 'empty' });
  });
});

describe('setVehicleMark — Standouts (phase 2)', () => {
  let db: AtlasDatabase;
  beforeEach(() => {
    db = new AtlasDatabase(`standout-test-${crypto.randomUUID()}`);
  });
  afterEach(async () => {
    await db.delete();
  });
  const deps = () => ({ repository: db });

  it('marks Driven + Registered on a Standout, independently, surviving a reopen', async () => {
    const driven = await setVehicleMark(
      { itemId: drivenStandout.id, mark: 'driven', on: true },
      deps(),
    );
    expect(driven.ok).toBe(true);
    expect(isVehicleDriven(driven.state)).toBe(true);
    const registered = await setVehicleMark(
      { itemId: drivenStandout.id, mark: 'registered', on: true },
      deps(),
    );
    expect(registered.ok).toBe(true);
    expect(isVehicleRegistered(registered.state)).toBe(true);
    db.close();
    await db.open();
    const reloaded = await db.getPersonalItemState(drivenStandout.id);
    expect(reloaded?.drivenAt).not.toBeNull();
    expect(reloaded?.registeredAt).not.toBeNull();
  });

  it('refuses Registered on a non-registerable Standout and writes nothing', async () => {
    const result = await setVehicleMark(
      { itemId: nonRegisterableStandout.id, mark: 'registered', on: true },
      deps(),
    );
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(await db.getPersonalItemState(nonRegisterableStandout.id)).toBeUndefined();
    const driven = await setVehicleMark(
      { itemId: nonRegisterableStandout.id, mark: 'driven', on: true },
      deps(),
    );
    expect(driven.ok).toBe(true);
  });

  it('refuses an unknown Standout id and writes nothing', async () => {
    const result = await setVehicleMark(
      { itemId: 'standout:no-such-variant', mark: 'driven', on: true },
      deps(),
    );
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(await db.loadPersonalItemStates()).toEqual([]);
  });
});

describe('setVehicleMark — the vehicle write path (v0.34.4)', () => {
  let db: AtlasDatabase;
  beforeEach(() => {
    db = new AtlasDatabase(`vehicle-test-${crypto.randomUUID()}`);
  });
  afterEach(async () => {
    await db.delete();
  });
  const deps = () => ({ repository: db });

  it('marks Driven on one tap, without touching Registered', async () => {
    const result = await setVehicleMark(
      { itemId: drivenVehicle.id, mark: 'driven', on: true },
      deps(),
    );
    expect(result.ok).toBe(true);
    expect(result.state?.drivenAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(result.state?.registeredAt).toBeUndefined();
    expect(isVehicleDriven(result.state)).toBe(true);
    expect(isVehicleRegistered(result.state)).toBe(false);
  });

  it('marks Registered independently, then unmarking Driven keeps it', async () => {
    await setVehicleMark({ itemId: drivenVehicle.id, mark: 'driven', on: true }, deps());
    const registered = await setVehicleMark(
      { itemId: drivenVehicle.id, mark: 'registered', on: true },
      deps(),
    );
    expect(registered.ok).toBe(true);
    expect(isVehicleDriven(registered.state)).toBe(true);
    expect(isVehicleRegistered(registered.state)).toBe(true);
    const undriven = await setVehicleMark(
      { itemId: drivenVehicle.id, mark: 'driven', on: false },
      deps(),
    );
    expect(undriven.ok).toBe(true);
    expect(isVehicleDriven(undriven.state)).toBe(false);
    expect(isVehicleRegistered(undriven.state)).toBe(true);
  });

  it('deletes the row when the last mark is cleared, and both marks survive a reopen', async () => {
    await setVehicleMark({ itemId: drivenVehicle.id, mark: 'driven', on: true }, deps());
    await setVehicleMark({ itemId: drivenVehicle.id, mark: 'registered', on: true }, deps());
    db.close();
    await db.open();
    const reloaded = await db.getPersonalItemState(drivenVehicle.id);
    expect(reloaded?.drivenAt).not.toBeNull();
    expect(reloaded?.registeredAt).not.toBeNull();
    const cleared = await setVehicleMark(
      { itemId: drivenVehicle.id, mark: 'driven', on: false },
      deps(),
    );
    expect(cleared.ok).toBe(true);
    expect(cleared.state?.registeredAt).not.toBeUndefined();
    const clearedBoth = await setVehicleMark(
      { itemId: drivenVehicle.id, mark: 'registered', on: false },
      deps(),
    );
    expect(clearedBoth.ok).toBe(true);
    expect(clearedBoth.state).toBeUndefined();
    expect(await db.getPersonalItemState(drivenVehicle.id)).toBeUndefined();
  });

  it('refuses Registered on a non-registerable model and writes nothing', async () => {
    const result = await setVehicleMark(
      { itemId: nonRegisterable.id, mark: 'registered', on: true },
      deps(),
    );
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(await db.getPersonalItemState(nonRegisterable.id)).toBeUndefined();
    // Driven is still a personal mark on the same model — the
    // registerable flag gates Registered only.
    const driven = await setVehicleMark(
      { itemId: nonRegisterable.id, mark: 'driven', on: true },
      deps(),
    );
    expect(driven.ok).toBe(true);
  });

  it('refuses an unknown vehicle id and writes nothing', async () => {
    const result = await setVehicleMark(
      { itemId: 'vehicle:no-such-model', mark: 'driven', on: true },
      deps(),
    );
    expect(result.ok).toBe(false);
    expect(result.code).toBe('validation');
    expect(await db.loadPersonalItemStates()).toEqual([]);
  });

  it('writes no CompletionRecord — the card counts cannot move', async () => {
    await setVehicleMark({ itemId: drivenVehicle.id, mark: 'driven', on: true }, deps());
    await setVehicleMark({ itemId: drivenVehicle.id, mark: 'registered', on: true }, deps());
    const { records } = await db.loadCompletion();
    expect(records).toEqual([]);
  });
});
