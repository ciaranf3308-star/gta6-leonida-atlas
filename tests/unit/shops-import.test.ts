import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  activeResolved,
  categoryForShop,
  checkFiles,
  computePins,
  isShopPinId,
  pinFor,
  pinIdForFbrito,
  pinIdForGt,
} from '../../scripts/apply-fbrito-shops-import.mjs';
import { GENERATED_FBRITO_SHOP_PLACES } from '../../src/data/shops-fbrito-pins.generated';
import { COLLECTABLE_CARD_PLACES } from '../../src/data/collectables';
import { LOOT_MAP_PLACES } from '../../src/data/loot-map';
import { catalogueFromSnapshot, categoryFor } from '../../src/data/catalogue';
import { kindForPlace } from '../../src/features/map/place-icons';
import { DEFAULT_LAYERS } from '../../src/features/map/layers';
import { buildGameDatabase, categoryProgress } from '../../src/domain/game-db';
import { opportunitiesForLocation } from '../../src/domain/opportunities';
import {
  isGenericKindName,
  layersRequestedByQuestion,
  retrieveForAsk,
  shopKindTagsForQuestion,
} from '../../src/features/ask/retrieval';

const manifest = JSON.parse(
  readFileSync(new URL('../../scripts/fbrito-shops-manifest.json', import.meta.url), 'utf8'),
);
const pinsText = readFileSync(
  new URL('../../src/data/shops-fbrito-pins.generated.ts', import.meta.url),
  'utf8',
);
const creditsText = readFileSync(
  new URL('../../src/features/project/ProjectPage.tsx', import.meta.url),
  'utf8',
);
const snapshot = JSON.parse(
  readFileSync(
    new URL('../../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', import.meta.url),
    'utf8',
  ),
);

const EXPECTED_COUNTS: Record<string, number> = {
  'street-food': 159,
  restaurant: 132,
  bar: 128,
  clothes: 75,
  'convenience-store': 69,
  'gas-station': 45,
  arcade: 31,
  weapons: 20,
  'pay-n-spray': 19,
  'pawn-shop': 17,
  electronics: 17,
  'shoe-shop': 17,
  pool: 17,
  'hair-salon': 15,
  'liquor-store': 13,
  tattoo: 10,
  'mod-shop': 8,
  'car-wash': 7,
  'vehicle-rental': 5,
  'mini-golf': 2,
};

const SHOP_LAYERS = [
  'shops-food',
  'shops-vehicles',
  'shops-weapons',
  'shops-style',
  'shops-pawn',
  'activities-arcade',
];

describe('fbrito shops import — manifest', () => {
  it('pins the fbrito source (same pinned commit as the card + collectibles imports)', () => {
    expect(manifest.source.pinnedCommit).toBe('77cd5024140f8ff857363998a210750191d9c777');
    expect(manifest.source.sha256).toBe('289628eedbf72f6139df570fc96071fbf2102149bd23920d6a2783789e3a1631');
    expect(manifest.source.byteSize).toBe(2048012);
    expect(manifest.source.records).toBe(5838);
    expect(manifest.source.licence).toBe('CC BY 4.0');
    expect(manifest.removed).toEqual([]);
  });

  it('resolves 806 pins with the measured per-kind counts', () => {
    expect(manifest.resolved).toHaveLength(806);
    expect(activeResolved(manifest)).toHaveLength(806);
    const byKind = new Map<string, number>();
    for (const r of manifest.resolved) byKind.set(r.kind, (byKind.get(r.kind) ?? 0) + 1);
    expect(Object.fromEntries(byKind)).toEqual(EXPECTED_COUNTS);
    const fbrito = manifest.resolved.filter((r: { method: string }) => r.method === 'fbrito');
    const gtApi = manifest.resolved.filter((r: { method: string }) => r.method === 'gtatown-api');
    expect(fbrito).toHaveLength(795);
    expect(gtApi).toHaveLength(11);
    const byLayer = new Map<string, number>();
    for (const r of manifest.resolved) byLayer.set(r.layerId, (byLayer.get(r.layerId) ?? 0) + 1);
    expect(Object.fromEntries(byLayer)).toEqual({
      'shops-food': 518,
      'shops-vehicles': 84,
      'shops-pawn': 17,
      'shops-weapons': 20,
      'shops-style': 117,
      'activities-arcade': 50,
    });
  });

  it('gtatown is the cross-reference, and the sole source for 11 spots', () => {
    const gtApi = manifest.resolved.filter((r: { method: string }) => r.method === 'gtatown-api');
    expect(gtApi.map((r: { kind: string }) => r.kind).sort()).toEqual([
      'car-wash',
      'pawn-shop',
      'pawn-shop',
      'pawn-shop',
      'pawn-shop',
      'pawn-shop',
      'restaurant',
      'restaurant',
      'restaurant',
      'restaurant',
      'restaurant',
    ]);
    for (const r of gtApi) {
      expect(r.sourceUrl).toMatch(/^https:\/\/gtatown\.com\//);
      expect(r.pinId.startsWith('shop:gtatown-')).toBe(true);
    }
    // Zenon's shares its venue with an Ammu-Nation — a different
    // opportunity at the same building, not a duplicate pin.
    const zenon = gtApi.find((r: { title: string }) => r.title === "Zenon's Pawn Shop")!;
    expect(zenon.note).toContain('ammu-nation-019');
    expect(zenon.note).toContain('3u');
  });

  it('fence IS pawn — the record names say so, not the kind field', () => {
    // The fbrito kind 'fence' covers TWO things: 19 Pay 'n' Spray
    // garages and 14 fence/pawn records (12 import, 2 held as GTADB
    // duplicates — the count below is the 31 that resolve).
    const fences = manifest.resolved.filter((r: { fbritoKind?: string }) => r.fbritoKind === 'fence');
    expect(fences).toHaveLength(31);
    const byKind = new Map<string, number>();
    for (const r of fences) byKind.set(r.kind, (byKind.get(r.kind) ?? 0) + 1);
    expect(Object.fromEntries(byKind)).toEqual({ 'pawn-shop': 12, 'pay-n-spray': 19 });
    // Every fence-kind pawn record resolves as a pawn shop.
    for (const r of fences.filter((r: { kind: string }) => r.kind === 'pawn-shop')) {
      expect(r.layerId).toBe('shops-pawn');
    }
    // The named ones: the pawn-shop names, the fences, and the
    // "will pay for narcotics, jewelry and marked bills" lockup.
    expect(fences.some((r: { title: string }) => r.title === 'La Perle Pawn Shop')).toBe(true);
    expect(fences.some((r: { title: string }) => r.title === 'Hamlet Pawn')).toBe(true);
    expect(fences.some((r: { title: string }) => r.title === "Brian's Lockup")).toBe(true);
    // The two GTADB pawn shops are NOT re-imported — they are already
    // in the app as GTADB pins, and the manifest says so. ('Buck' alone
    // is too broad a check: "Bang For Your Buck" cabinets ×17, Buck's
    // Burgers, Buck Creek Country Store and Bull & Buck Steakhouse are
    // all legitimately imported — so match the exact pawn-shop name.)
    expect(manifest.resolved.some((r: { title: string }) => r.title === 'Avery Pawn')).toBe(false);
    expect(
      manifest.resolved.some(
        (r: { title: string }) =>
          r.title === "Buck's Jewelry & Pawn" || r.title === 'Buck’s Jewelry & Pawn',
      ),
    ).toBe(false);
    expect(
      manifest.stats.gtOnlyDecisions.some(
        (d: { name: string; decision: string }) =>
          d.name === 'Avery Pawn' && d.decision.startsWith('already in the app'),
      ),
    ).toBe(true);
  });

  it('barbers are not a gap — 18 hair salons in the file, 15 new pins', () => {
    const hair = manifest.resolved.filter((r: { kind: string }) => r.kind === 'hair-salon');
    expect(hair).toHaveLength(15);
    for (const name of ['Crosstown Cutz', 'Clip & Fade', 'Captain Starlings Barber Shop']) {
      expect(hair.some((r: { title: string }) => r.title === name), name).toBe(true);
    }
    // Sara's and Kurt's are GTADB-only — already in the app, so they
    // are not in the import (and must not be reported missing).
    expect(manifest.resolved.some((r: { title: string }) => r.title.includes("Sara's"))).toBe(false);
    expect(manifest.resolved.some((r: { title: string }) => r.title.includes("Kurt's"))).toBe(false);
    const places = catalogueFromSnapshot(snapshot);
    expect(places.find((p) => p.id === 'L360')!.title).toContain("Sara's");
    expect(places.find((p) => p.id === 'L360')!.layerId).toBe('shops-style');
  });

  it('holds the non-shops with reasons: banks, utilities, comics, duplicates', () => {
    expect(manifest.held).toHaveLength(354);
    expect(manifest.stats.heldByReason).toEqual({
      'bank — already covered by loot-map jobs': 22,
      'utility (ATM / EV charger)': 250,
      'vehicle request line': 3,
      'comics — magazine-rack spot, not a shop': 7,
      'duplicate of a GTADB place': 71,
      'position disagreement with a GTADB place': 1,
    });
    // The 22 banks are the loot-map bank jobs, not missing shops —
    // the offset is systematic, not 22 disagreements.
    const bankHeld = manifest.held.filter((h: { reason?: string }) =>
      (h.reason ?? '').includes('loot-map'),
    );
    expect(bankHeld).toHaveLength(22);
    // The 7 'Comics' records are magazine-rack spots already carried
    // as magazine pins from the v0.33.4 import.
    const comicsHeld = manifest.held.filter((h: { reason?: string }) =>
      (h.reason ?? '').includes('magazine'),
    );
    expect(comicsHeld).toHaveLength(7);
  });

  it('measures Rialto Islands the way the user framed it', () => {
    // The islands themselves have NO shops in fbrito's data — they
    // are residential (Vespucci Mansion and houses), and the 40-pin
    // count an earlier version of this test asserted was a bug: the
    // join measured a hardcoded northern box (Key Lento/Hamlet) and
    // called it Rialto. The honest numbers: 0 pins on the islands,
    // 31 mainland shops within 1000u of his framing centre (510,1147)
    // — Bayside, Ocean Beach, Waxman Island — which is what his
    // Rialto framing actually shows around the islands.
    expect(manifest.stats.rialtoBbox).toEqual({
      minX: -106.5,
      maxX: 1225.8,
      minY: 1020.7,
      maxY: 1470.5,
    });
    expect(manifest.stats.rialtoPins).toBe(0);
    expect(manifest.stats.rialtoByKind).toEqual({});
    expect(manifest.stats.nearRialtoCentre).toEqual({ x: 510, y: 1147 });
    expect(manifest.stats.nearRialtoRadiusU).toBe(1000);
    expect(manifest.stats.nearRialtoPins).toBe(31);
    expect(manifest.stats.nearRialtoByKind).toEqual({
      'gas-station': 1,
      'convenience-store': 1,
      'car-wash': 1,
      electronics: 2,
      'shoe-shop': 2,
      'liquor-store': 1,
      'pay-n-spray': 1,
      bar: 7,
      restaurant: 6,
      'street-food': 5,
      arcade: 2,
      pool: 1,
      'vehicle-rental': 1,
    });
  });

  it('names the gaps instead of inventing positions for them', () => {
    expect(manifest.gap.map((g: { kind: string }) => g.kind).sort()).toEqual([
      'bar',
      'clothes',
      'comics',
      'convenience-store',
      'gas-station',
      'nightclub',
      'pawn-shop',
      'restaurant',
    ]);
    // The pawn gap counts honestly: 5 gt-only pins import (Avery Pawn
    // and Buck's Jewelry & Pawn are already GTADB pins).
    const pawnGap = manifest.gap.find((g: { kind: string }) => g.kind === 'pawn-shop')!;
    expect(pawnGap.reason).toContain('5 import as gt-only pins');
    expect(pawnGap.reason).toContain('Avery Pawn');
    // Full gtatown agreement where the list is complete: every
    // Ammu-Nation, barber, shoe shop and tattoo parlour agrees ≤10u.
    expect(manifest.stats.gtAgreement).toMatchObject({
      weapons: 20,
      hair: 15,
      shoes: 17,
      tattoo: 10,
    });
  });
});

describe('fbrito shops import — pins file', () => {
  it('passes the apply-script check: pins match the manifest', () => {
    expect(checkFiles(manifest, pinsText)).toEqual([]);
  });

  it('carries per-record provenance on every pin, and its category equals categoryFor', () => {
    expect(GENERATED_FBRITO_SHOP_PLACES).toHaveLength(806);
    for (const pin of GENERATED_FBRITO_SHOP_PLACES) {
      expect(pin.evidence).toBe('approximate');
      expect(SHOP_LAYERS).toContain(pin.layerId);
      // The category invariant: the pin's stored category is the one
      // the catalogue derives from its own tags + layer.
      expect(pin.category).toBe(categoryFor(pin.tags, pin.layerId));
      expect(isShopPinId(pin.id)).toBe(true);
      const entry = manifest.resolved.find((r: { pinId: string }) => r.pinId === pin.id);
      expect(entry, pin.id).toBeDefined();
      expect(pin.position).toEqual(entry.position);
      // The pin's own kind (from its tag) is the manifest kind.
      expect(kindForPlace(pin)).toBe(entry.kind);
      // Provenance: the position source, with a URL, on every pin.
      expect(pin.source.url).toMatch(/^https:\/\//);
      if (pin.tags.includes('fbrito-import')) {
        expect(pin.source.title).toMatch(/Open GTA 6 Map.*CC BY 4\.0/);
        // The per-record viewer page (same as the card/collectible
        // pins) — the manifest keeps the pinned-file blob URL.
        expect(pin.source.url).toBe(`https://fbritoferreira.github.io/gta6/?id=${entry.fbritoId}`);
      } else {
        expect(pin.tags).toContain('gtatown-api');
        expect(pin.source.title).toBe('gtatown public API');
        expect(pin.source.url).toMatch(/^https:\/\/gtatown\.com\//);
      }
      // No imported pin claims enterability — the file never states
      // it per shop, so no robbery-shop or interior opportunity may
      // derive from these pins.
      expect(pin.tags, pin.id).not.toContain('enterable');
    }
    expect(pinsText).toContain('77cd5024140f8ff857363998a210750191d9c777');
  });

  it('no pin id collides with an existing catalogue place', () => {
    const existing = new Set<string>();
    for (const place of [...COLLECTABLE_CARD_PLACES, ...LOOT_MAP_PLACES]) existing.add(place.id);
    for (const pin of GENERATED_FBRITO_SHOP_PLACES) {
      expect(existing.has(pin.id), pin.id).toBe(false);
    }
    expect(new Set(GENERATED_FBRITO_SHOP_PLACES.map((p) => p.id)).size).toBe(806);
  });

  it('pin ids round-trip through the apply helpers', () => {
    expect(pinIdForFbrito('fence-002')).toBe('shop:fbrito-fence-002');
    expect(pinIdForGt('dorado-pawn-shop-vice-city')).toBe('shop:gtatown-dorado-pawn-shop-vice-city');
    const laPerle = GENERATED_FBRITO_SHOP_PLACES.find((p) => p.id === 'shop:fbrito-fence-002')!;
    expect(laPerle.title).toBe('La Perle Pawn Shop');
    expect(laPerle.position).toEqual({ x: -617.6, y: 1654.4 });
    expect(kindForPlace(laPerle)).toBe('pawn-shop');
    expect(categoryForShop({ kind: 'pawn-shop', layerId: 'shops-pawn' })).toBe('food-drink');
    // A generic name carries its area so it reads in a list.
    const wash = GENERATED_FBRITO_SHOP_PLACES.find((p) => p.id === 'shop:gtatown-car-wash-hamlet')!;
    expect(wash.title).toBe('Car Wash · Hamlet');
    expect(wash.region).toBe('Hamlet');
  });

  it('takedown: moving an entry to removed drops its pin', () => {
    const copy = JSON.parse(JSON.stringify(manifest));
    const entry = copy.resolved.find((r: { pinId: string }) => r.pinId === 'shop:fbrito-fence-002')!;
    copy.resolved = copy.resolved.filter((r: { pinId: string }) => r.pinId !== entry.pinId);
    copy.removed = [{ ...entry, removedAt: '2026-11-30T00:00:00.000Z', reason: 'takedown drill' }];
    const pins = computePins(copy);
    expect(pins).toHaveLength(805);
    expect(pins.some((p: { id: string }) => p.id === 'shop:fbrito-fence-002')).toBe(false);
    // Re-applying the untouched manifest still matches the file.
    expect(checkFiles(manifest, pinsText)).toEqual([]);
    // pinFor renders a gt-API pin with gtatown provenance.
    const gtEntry = manifest.resolved.find((r: { method: string }) => r.method === 'gtatown-api')!;
    const gtPin = pinFor(gtEntry);
    expect(gtPin.source.title).toBe('gtatown public API');
    expect(gtPin.evidence).toBe('approximate');
  });

  it('the pins are in the catalogue', () => {
    const places = catalogueFromSnapshot(snapshot);
    const ids = new Set(places.map((p) => p.id));
    for (const pin of GENERATED_FBRITO_SHOP_PLACES) {
      expect(ids.has(pin.id), pin.id).toBe(true);
    }
  });

  it('the 30 GTADB shops-food places break down by kind — 2 nightclubs, not 5', () => {
    // The layer description once claimed 5 nightclubs; the true
    // breakdown (measured 2026-11-30 from the catalogue) is 18
    // unkinded + 9 restaurant + 2 nightclub + 1 street-food.
    const places = catalogueFromSnapshot(snapshot);
    const gtadbFood = places.filter(
      (p) => p.layerId === 'shops-food' && !p.id.startsWith('shop:'),
    );
    expect(gtadbFood).toHaveLength(30);
    const byKind = new Map<string, number>();
    for (const p of gtadbFood) {
      const kind = kindForPlace(p) ?? '(no kind)';
      byKind.set(kind, (byKind.get(kind) ?? 0) + 1);
    }
    expect(byKind.get('nightclub')).toBe(2);
    expect(byKind.get('restaurant')).toBe(9);
    expect(byKind.get('street-food')).toBe(1);
    expect(byKind.get('(no kind)')).toBe(18);
    expect(gtadbFood.filter((p) => kindForPlace(p) === 'nightclub').map((p) => p.id).sort()).toEqual([
      'L190',
      'L556',
    ]);
  });

  it('the Credits page attributes the shop import', () => {
    expect(creditsText).toContain('806 shop pins');
    expect(creditsText).toContain('fence');
    expect(creditsText).toContain('fbrito-shops-manifest.json');
    expect(creditsText).toContain('ATMs (161) and EV');
  });
});

describe('fbrito shops import — game-db opportunities', () => {
  function buildFullDb() {
    return buildGameDatabase({ places: catalogueFromSnapshot(snapshot) });
  }

  it('derives the database at the measured counts: 7,553 locations, 1,802 opportunities, 2,535 items, 18 sets, 241 areas', () => {
    const db = buildFullDb();
    expect(db.locations.size).toBe(7553); // 6,747 + 806 shop pins (30 Nov 2026 import)
    expect(db.opportunities.size).toBe(1802); // 1,043 + 756 shop + 3 pool-opponent venues
    expect(db.items.size).toBe(2535); // unchanged — shop pins add no collectible items
    expect(db.sets.size).toBe(18);
    expect(db.areas.size).toBe(241); // 240 + 1 new town (East Belville, from the gt-only restaurant)
    const byKind = new Map<string, number>();
    for (const opp of db.opportunities.values()) {
      byKind.set(opp.kind, (byKind.get(opp.kind) ?? 0) + 1);
    }
    expect(byKind.get('shop')).toBe(1006); // 250 + 756 shop-tagged pins (arcade/pool/mini-golf carry no shop tag)
    expect(byKind.get('robbery-shop')).toBe(119); // unchanged — no imported pin claims enterability
    expect(byKind.get('bank-job')).toBe(29);
    expect(byKind.get('break-in')).toBe(47);
    expect(byKind.get('interior')).toBe(391); // unchanged
    expect(byKind.get('gym')).toBe(9);
    expect(byKind.get('workout-equipment')).toBe(3);
    expect(byKind.get('activity')).toBe(7); // 4 + Skeeter's, Zotico's, Kowaachobee (see below)
    expect(byKind.get('discovery')).toBe(73);
    expect(byKind.get('gang-op') ?? 0).toBe(39);
    expect(byKind.get('mission') ?? 0).toBe(0);
    expect(byKind.get('vehicle-loot') ?? 0).toBe(16);
    expect(byKind.get('easter-egg') ?? 0).toBe(63);
  });

  it('a pawn pin is a shop opportunity labelled Pawn shop — never a robbery or an interior', () => {
    const db = buildFullDb();
    for (const id of ['shop:fbrito-fence-002', 'shop:gtatown-dorado-pawn-shop-vice-city']) {
      const location = db.locations.get(id)!;
      expect(location.placement).toBe('pinned');
      expect(location.evidence[0]!.kind).toBe('approximate');
      const opps = db.opportunitiesByLocation.get(id)!;
      expect(opps.map((opp) => opp.kind)).toEqual(['shop']);
      expect(opps[0]!.label).toBe('Pawn shop');
    }
    // The same rule, directly on a synthetic location (no snapshot needed).
    const synthetic = opportunitiesForLocation({
      id: 'L9998',
      name: "La Perle Pawn Shop, Vice City",
      nameUncertain: false,
      position: { x: 0, y: 0 },
      placement: 'pinned',
      areaId: 'area:vice-city',
      footprint: null,
      evidence: [],
      tags: ['pawn-shop', '#fence', 'retail', 'fbrito-import'],
      description: '',
    });
    expect(synthetic.map((opp) => opp.kind)).toEqual(['shop']);
    expect(synthetic[0]!.label).toBe('Pawn shop');
    // And smash-grabs stays unimported: 0 pawn robbery-shop
    // opportunities exist, because no source states enterability per
    // pawn shop. A pawn pin is a place to buy/sell, not a hold-up target.
    expect(categoryProgress(db, 'smash-grabs').basis).toBe('reconciled');
    expect(
      [...db.opportunities.values()].filter(
        (opp) => opp.kind === 'robbery-shop' && opp.detail === 'pawn',
      ),
    ).toHaveLength(0);
  });

  it('the three pool-opponent venues with no GTADB record now yield an activity opportunity', () => {
    // opportunities.ts said Skeeter's, Zotico's and Kowaachobee "have
    // no GTADB record, so they yield nothing here" — the import
    // supplies them as fbrito bar/café pins, so all seven venues now
    // yield an opportunity.
    const db = buildFullDb();
    for (const id of ['shop:fbrito-bar-012', 'shop:fbrito-bar-021', 'shop:fbrito-cafe-takeout-014']) {
      const opps = db.opportunitiesByLocation.get(id)!;
      expect(opps.map((opp) => opp.kind)).toContain('activity');
      expect(opps.find((opp) => opp.kind === 'activity')!.label).toMatch(/Pool \(8-ball\)/);
    }
    // An arcade cabinet is a thing to play, not a shop — no
    // opportunity derives from it (the model has no cabinet kind).
    expect(db.opportunitiesByLocation.get('shop:fbrito-arcade-001')).toEqual([]);
  });

  it('the gt-only restaurant creates the East Belville town node', () => {
    const db = buildFullDb();
    const eastBelville = db.areas.get('area:east-belville')!;
    expect(eastBelville.level).toBe('town');
    expect(eastBelville.locationIds).toEqual(['shop:gtatown-restaurant-east-belville-c7c3eab4']);
  });
});

describe('fbrito shops import — Ask routing', () => {
  const layers = () => DEFAULT_LAYERS.map((layer) => ({ ...layer, visible: false }));
  const filters = { hideFound: false, remainingOnly: false, countyId: null };
  const places = catalogueFromSnapshot(snapshot);

  it('a pawn question asks for the shops family, and answers with pawn shops only', () => {
    expect(layersRequestedByQuestion('where is a pawn shop?', layers())).toEqual([
      'shops-weapons',
      'shops-style',
      'shops-food',
      'shops-vehicles',
      'shops-pawn',
    ]);
    expect(shopKindTagsForQuestion('where is a pawn shop?')).toEqual(['pawn-shop', '#fence']);
    const result = retrieveForAsk({ question: 'where is a pawn shop?', places, layers: layers(), filters });
    expect(result.requestedLayerIds).toContain('shops-pawn');
    // The highlight chip reads requestedLayerNames[0] — the narrowed
    // kind's layer leads, so the chip says "Pawn shops", not "Weapons
    // shops" (the first shops-* layer in registry order).
    expect(result.requestedLayerIds[0]).toBe('shops-pawn');
    expect(result.requestedLayerNames[0]).toBe('Pawn shops');
    // 17 imported pawn pins + the 2 GTADB #fence places (uncertain,
    // demolished — still pawn shops, flagged as such).
    expect(result.records).toHaveLength(19);
    expect(result.records.filter((p) => p.layerId === 'shops-pawn')).toHaveLength(17);
    expect(result.records.map((p) => p.id)).toContain('shop:fbrito-fence-002');
    expect(result.records.map((p) => p.id)).toContain('shop:gtatown-dorado-pawn-shop-vice-city');
    expect(result.records.map((p) => p.id)).toContain('L1104');
    // Not a clothes shop, not a bar, not the interiors layer.
    expect(result.records.every((p) => p.layerId === 'shops-pawn' || p.layerId === 'uncertain')).toBe(true);
  });

  it('a pool question asks for the arcade layer, and answers with pool tables only', () => {
    expect(layersRequestedByQuestion('where can I play pool?', layers())).toEqual([
      'activities-arcade',
    ]);
    expect(shopKindTagsForQuestion('where can I play pool?')).toEqual(['pool']);
    const result = retrieveForAsk({ question: 'where can I play pool?', places, layers: layers(), filters });
    expect(result.requestedLayerIds).toEqual(['activities-arcade']);
    expect(result.requestedLayerNames[0]).toBe('Arcades & games');
    expect(result.records).toHaveLength(17);
    expect(result.records.every((p) => p.tags.includes('pool'))).toBe(true);
    // Not the Starlet Motel swimming pool, not an arcade cabinet.
    expect(result.records.map((p) => p.id)).not.toContain('L1159');
    expect(result.records.some((p) => p.tags.includes('arcade'))).toBe(false);
  });

  it('a gas question labels its highlight "Vehicle services", not the first shops layer', () => {
    const result = retrieveForAsk({ question: 'where is a gas station?', places, layers: layers(), filters });
    expect(result.requestedLayerIds[0]).toBe('shops-vehicles');
    expect(result.requestedLayerNames[0]).toBe('Vehicle services');
    // 51 gas-station-tagged places in the catalogue, capped at 30.
    expect(result.records).toHaveLength(30);
    expect(result.records.every((p) => p.tags.includes('gas-station') || p.tags.includes('#gas'))).toBe(true);
  });

  it('a rental question answers with the 5 vehicle-rental pins', () => {
    expect(layersRequestedByQuestion('where can I rent a car?', layers())).toContain('shops-vehicles');
    expect(shopKindTagsForQuestion('where can I rent a car?')).toEqual(['vehicle-rental', '#rental']);
    const result = retrieveForAsk({ question: 'where can I rent a car?', places, layers: layers(), filters });
    expect(result.records).toHaveLength(5);
    expect(result.records.every((p) => p.layerId === 'shops-vehicles')).toBe(true);
    expect(result.records.every((p) => p.tags.includes('vehicle-rental'))).toBe(true);
  });

  it('an arcade question answers with arcade cabinets, a mini-golf question with the 2 courses', () => {
    const arcade = retrieveForAsk({ question: 'arcade near me', places, layers: layers(), filters });
    expect(arcade.requestedLayerIds).toEqual(['activities-arcade']);
    expect(arcade.records).toHaveLength(30); // ASK_MAX_RECORDS caps the 31 cabinets
    expect(arcade.records.every((p) => p.tags.includes('arcade'))).toBe(true);
    const golf = retrieveForAsk({ question: 'where can I play mini golf?', places, layers: layers(), filters });
    expect(golf.records).toHaveLength(2);
    expect(golf.records.every((p) => p.tags.includes('mini-golf'))).toBe(true);
  });

  it('a gas-station question answers with gas stations only', () => {
    expect(shopKindTagsForQuestion('where is a gas station?')).toEqual(['gas-station', '#gas']);
    const result = retrieveForAsk({ question: 'where is a gas station?', places, layers: layers(), filters });
    expect(result.records).toHaveLength(30); // ASK_MAX_RECORDS caps the 51 stations
    expect(
      result.records.every((p) => p.tags.includes('gas-station') || p.tags.includes('#gas')),
    ).toBe(true);
  });

  it('a generic kind name is not a place anchor — but a specific place still wins', () => {
    // "Pawn Shop", "Pool" and "Gas Station" are kind names that are
    // also place names; they must not hijack the kind question.
    expect(isGenericKindName('Pawn Shop', ['shops-pawn'])).toBe(true);
    expect(isGenericKindName('Pool', ['activities-arcade'])).toBe(true);
    expect(isGenericKindName('Gas Station', ['shops-vehicles'])).toBe(true);
    // A bare "pool" asks for nothing, so it never counts as generic.
    expect(isGenericKindName('Pool', [])).toBe(false);
    // A name that adds words beyond the kind is a specific place.
    expect(isGenericKindName('Gas Station Meth Front', ['shops-vehicles'])).toBe(false);
    expect(isGenericKindName('Pawn & Gun', ['shops-weapons'])).toBe(false);
    // "where is Pawn & Gun?" still answers with the gun shop first.
    const gun = retrieveForAsk({ question: 'where is Pawn & Gun?', places, layers: layers(), filters });
    expect(gun.requestedLayerIds).toEqual(['shops-weapons']);
    expect(gun.records[0]!.id).toBe('L298');
    // "where is Gas Station Meth Front?" still answers with the op
    // alone — the kind narrowing never fires on the anchor's words.
    const op = retrieveForAsk({ question: 'where is Gas Station Meth Front?', places, layers: layers(), filters });
    expect(op.requestedLayerIds).toEqual(['gang-op']);
    expect(op.records.map((p) => p.id)).toEqual(['gang-op:gas-station-meth-front']);
  });
});
