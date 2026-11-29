import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  activeResolved,
  checkFiles,
  computePins,
  isCollectiblePinId,
  pinFor,
  pinIdForFbrito,
  pinIdForGt,
} from '../../scripts/apply-fbrito-collectibles-import.mjs';
import { GENERATED_FBRITO_COLLECTIBLE_PLACES } from '../../src/data/collectibles-fbrito-pins.generated';
import { COLLECTABLE_CARD_PLACES } from '../../src/data/collectables';
import { LOOT_MAP_PLACES } from '../../src/data/loot-map';
import { catalogueFromSnapshot } from '../../src/data/catalogue';
import { kindForPlace } from '../../src/features/map/place-icons';

const manifest = JSON.parse(
  readFileSync(new URL('../../scripts/fbrito-collectibles-manifest.json', import.meta.url), 'utf8'),
);
const pinsText = readFileSync(
  new URL('../../src/data/collectibles-fbrito-pins.generated.ts', import.meta.url),
  'utf8',
);
const creditsText = readFileSync(
  new URL('../../src/features/project/ProjectPage.tsx', import.meta.url),
  'utf8',
);

const STASH_RE = /\b(stash|drug|weed|cocaine|cannabis|acid)\b/i;
const FLAM_RE = /cocaine flamingo/i;

const EXPECTED_COUNTS: Record<string, number> = {
  'loot-box': 493,
  vehicles: 439,
  waink: 131,
  magazines: 127,
  meteorite: 117,
  scoop: 110,
  hoops: 100,
  murals: 90,
  flamingos: 88,
  'drug-stash': 69,
  'easter-eggs': 63,
  treasure: 48,
  watches: 36,
  bottles: 6,
  underwater: 3,
  meditations: 1,
};

describe('fbrito collectibles import — manifest', () => {
  it('pins the fbrito source (same pinned commit as the card import)', () => {
    expect(manifest.source.pinnedCommit).toBe('77cd5024140f8ff857363998a210750191d9c777');
    expect(manifest.source.sha256).toBe('289628eedbf72f6139df570fc96071fbf2102149bd23920d6a2783789e3a1631');
    expect(manifest.source.byteSize).toBe(2048012);
    expect(manifest.source.records).toBe(5838);
    expect(manifest.source.licence).toBe('CC BY 4.0');
    expect(manifest.removed).toEqual([]);
  });

  it('resolves 1,921 pins with the measured per-kind counts', () => {
    expect(manifest.resolved).toHaveLength(1921);
    expect(activeResolved(manifest)).toHaveLength(1921);
    const byKind = new Map<string, number>();
    for (const r of manifest.resolved) byKind.set(r.kind, (byKind.get(r.kind) ?? 0) + 1);
    expect(Object.fromEntries(byKind)).toEqual(EXPECTED_COUNTS);
    const fbrito = manifest.resolved.filter((r: { method: string }) => r.method === 'fbrito');
    const gtApi = manifest.resolved.filter((r: { method: string }) => r.method === 'gtatown-api');
    expect(fbrito).toHaveLength(1915);
    expect(gtApi).toHaveLength(6);
  });

  it('gtatown is the cross-reference, and the sole source for 6 spots', () => {
    const gtApi = manifest.resolved.filter((r: { method: string }) => r.method === 'gtatown-api');
    expect(gtApi.map((r: { kind: string }) => r.kind).sort()).toEqual([
      'scoop', 'waink', 'waink', 'waink', 'waink', 'watches',
    ]);
    for (const r of gtApi) {
      expect(r.sourceUrl).toMatch(/^https:\/\/gtatown\.com\//);
      expect(r.pinId.startsWith('collectible:gtatown-')).toBe(true);
    }
    // The cross-check: Hoop 54 agrees to 0.2u between the sources.
    const hoop54 = manifest.resolved.find((r: { fbritoId: string }) => r.fbritoId === 'basketball-041');
    expect(hoop54.gtAgreementU).toBeLessThanOrEqual(1);
    expect(hoop54.gtUrl).toBe('https://gtatown.com/locations/hoop-54-vice-dale-county');
  });

  it('drug stashes are split from loot boxes by name, not by kind', () => {
    // Every drug-stash pin is stash-named (the split that makes the
    // violet pill a different thing from the yellow box).
    for (const r of manifest.resolved.filter((r: { kind: string }) => r.kind === 'drug-stash')) {
      expect(r.title, r.fbritoId).toMatch(STASH_RE);
    }
    // A hidden-package loot box is a NAMED ITEM, never stash-named.
    for (const r of manifest.resolved.filter(
      (r: { kind: string; fbritoId?: string }) => r.kind === 'loot-box' && r.fbritoId?.startsWith('hidden-package-'),
    )) {
      expect(r.title, r.fbritoId).not.toMatch(STASH_RE);
    }
    // Flamingos hide inside kind 'package' — the name wins over the kind.
    // (3 kind-'flamingo' records carry hidden-package- ids, so the
    // fbrito kind, not the id prefix, is the test.)
    const packageFlamingos = manifest.resolved.filter(
      (r: { kind: string; fbritoKind?: string }) => r.kind === 'flamingos' && r.fbritoKind === 'package',
    );
    expect(packageFlamingos.length).toBe(55);
    for (const r of packageFlamingos) expect(r.title, r.fbritoId).toMatch(FLAM_RE);
    // And the flamingo gap is closed: 88 fbrito flamingos vs gtatown's 84.
    expect(manifest.stats.agreement.flamingos).toMatchObject({ fbrito: 88, gtatown: 84 });
  });

  it('magazines dedupe by title, not by venue', () => {
    // High Rollerz 3 vs the existing "High Rollerz, issue 37" pin are
    // DIFFERENT issues at the same club — both stay.
    expect(manifest.resolved.some((r: { fbritoId: string }) => r.fbritoId === 'magazine-014')).toBe(true);
    // RX Men and Off the Hook 1 ARE the existing venue pins — held.
    expect(manifest.held.some((h: { fbritoId: string }) => h.fbritoId === 'magazine-043')).toBe(true);
    expect(manifest.held.some((h: { fbritoId: string }) => h.fbritoId === 'magazine-027')).toBe(true);
    // Book Swap 1 and "Book: Killer Prom" are the same book, 6u apart.
    expect(manifest.held.some((h: { fbritoId: string }) => h.fbritoId === 'book-swap-007')).toBe(true);
    expect(manifest.resolved.some((r: { fbritoId: string }) => r.fbritoId === 'book-swap-010')).toBe(true);
  });

  it('measures Rialto Islands the way the user framed it', () => {
    expect(manifest.stats.rialto).toEqual({
      vehicles: 13,
      'loot-box': 5,
      hoops: 3,
      magazines: 4,
      flamingos: 1,
      'drug-stash': 1,
      watches: 3,
    });
    // The 14th car (Calder Dot Matrix Dibnah, y 1487) sits just
    // outside the strict GTADB bbox — the wide-box count catches it.
    expect(manifest.stats.rialtoVehiclesWideBox).toBe(14);
  });

  it('holds the out-of-scope kinds with reasons, and names the gaps', () => {
    const heldKinds = new Set(manifest.held.filter((h: { count: number }) => h.count != null).map((h: { kind: string }) => h.kind));
    for (const kind of ['vehicle-request', 'safe', 'smash', 'stunt', 'drone', 'race', 'other-wyman-car']) {
      expect(heldKinds.has(kind), kind).toBe(true);
    }
    expect(manifest.gap.length).toBeGreaterThanOrEqual(2);
  });
});

describe('fbrito collectibles import — pins file', () => {
  it('passes the apply-script check: pins match the manifest', () => {
    expect(checkFiles(manifest, pinsText)).toEqual([]);
  });

  it('carries per-record provenance on every pin', () => {
    expect(GENERATED_FBRITO_COLLECTIBLE_PLACES).toHaveLength(1921);
    for (const pin of GENERATED_FBRITO_COLLECTIBLE_PLACES) {
      expect(pin.evidence).toBe('approximate');
      expect(pin.layerId).toBe('loot-collectibles');
      expect(pin.category).toBe('collectibles');
      expect(isCollectiblePinId(pin.id)).toBe(true);
      const entry = manifest.resolved.find((r: { pinId: string }) => r.pinId === pin.id);
      expect(entry, pin.id).toBeDefined();
      expect(pin.position).toEqual(entry.position);
      // The pin's own kind (from its tag) is the manifest kind.
      expect(kindForPlace(pin)).toBe(entry.kind);
      // Provenance: the position source, with a URL, on every pin.
      expect(pin.source.url).toMatch(/^https:\/\//);
      if (pin.tags.includes('fbrito-import')) {
        expect(pin.source.title).toMatch(/Open GTA 6 Map.*CC BY 4\.0/);
        expect(pin.source.url).toContain('fbritoferreira/gta6');
      } else {
        expect(pin.tags).toContain('gtatown-api');
        expect(pin.source.title).toBe('gtatown public API');
        expect(pin.source.url).toMatch(/^https:\/\/gtatown\.com\//);
      }
    }
    expect(pinsText).toContain('77cd5024140f8ff857363998a210750191d9c777');
  });

  it('no pin id collides with an existing catalogue place', () => {
    const existing = new Set<string>();
    for (const place of [...COLLECTABLE_CARD_PLACES, ...LOOT_MAP_PLACES]) existing.add(place.id);
    expect(existing.size).toBe(COLLECTABLE_CARD_PLACES.length + LOOT_MAP_PLACES.length);
    for (const pin of GENERATED_FBRITO_COLLECTIBLE_PLACES) {
      expect(existing.has(pin.id), pin.id).toBe(false);
    }
    expect(new Set(GENERATED_FBRITO_COLLECTIBLE_PLACES.map((p) => p.id)).size).toBe(1921);
  });

  it('pin ids round-trip through the apply helpers', () => {
    expect(pinIdForFbrito('basketball-041')).toBe('collectible:fbrito-basketball-041');
    expect(pinIdForGt('no-flusher-tag-01')).toBe('collectible:gtatown-no-flusher-tag-01');
    const hoop54 = GENERATED_FBRITO_COLLECTIBLE_PLACES.find((p) => p.id === 'collectible:fbrito-basketball-041')!;
    expect(hoop54.title).toBe('Hoop 54 - Vice-Dale County');
    expect(hoop54.position).toEqual({ x: 518.4, y: 1347.2 });
    expect(kindForPlace(hoop54)).toBe('hoops');
    // A generic name carries its area so it reads in a list.
    const box = GENERATED_FBRITO_COLLECTIBLE_PLACES.find((p) => p.id === 'collectible:fbrito-yellow-loot-box-091')!;
    expect(box.title).toBe('Yellow Loot Box · Rialto Islands');
  });

  it('takedown: moving an entry to removed drops its pin', () => {
    const copy = JSON.parse(JSON.stringify(manifest));
    const entry = copy.resolved.find((r: { pinId: string }) => r.pinId === 'collectible:fbrito-basketball-041')!;
    copy.resolved = copy.resolved.filter((r: { pinId: string }) => r.pinId !== entry.pinId);
    copy.removed = [{ ...entry, removedAt: '2026-11-29T00:00:00.000Z', reason: 'takedown drill' }];
    const pins = computePins(copy);
    expect(pins).toHaveLength(1920);
    expect(pins.some((p: { id: string }) => p.id === 'collectible:fbrito-basketball-041')).toBe(false);
    // Re-applying the untouched manifest still matches the file.
    expect(checkFiles(manifest, pinsText)).toEqual([]);
    // pinFor renders a gt-API pin with gtatown provenance.
    const gtEntry = manifest.resolved.find((r: { method: string }) => r.method === 'gtatown-api')!;
    const gtPin = pinFor(gtEntry);
    expect(gtPin.source.title).toBe('gtatown public API');
    expect(gtPin.evidence).toBe('approximate');
  });

  it('the pins are in the catalogue', () => {
    const snapshot = JSON.parse(
      readFileSync(
        new URL('../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', import.meta.url),
        'utf8',
      ),
    );
    const places = catalogueFromSnapshot(snapshot);
    const ids = new Set(places.map((p) => p.id));
    for (const pin of GENERATED_FBRITO_COLLECTIBLE_PLACES) {
      expect(ids.has(pin.id), pin.id).toBe(true);
    }
  });

  it('the Credits page attributes the collectibles import', () => {
    expect(creditsText).toContain('1,921 further candidate pins');
    expect(creditsText).toContain('Drug stashes are split from loot boxes by name');
    expect(creditsText).toContain('fbrito-collectibles-manifest.json');
  });
});
