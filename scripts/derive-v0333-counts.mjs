// Derivation helper: build the game DB with and without the new
// collectible pins, and diff areas / opportunities / items.
import { readFileSync } from 'node:fs';
import { catalogueFromSnapshot } from '../src/data/catalogue.ts';
import { buildGameDatabase } from '../src/domain/game-db.ts';

const snapshot = JSON.parse(
  readFileSync(new URL('../public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', import.meta.url), 'utf8'),
);
const full = catalogueFromSnapshot(snapshot);
const fullDb = buildGameDatabase({ places: full });
const without = full.filter((p) => !p.id.startsWith('collectible:fbrito-') && !p.id.startsWith('collectible:gtatown-'));
const baseDb = buildGameDatabase({ places: without });

console.log('places: full', full.length, 'without-new', without.length, 'new', full.length - without.length);
console.log('locations: full', fullDb.locations.size, 'base', baseDb.locations.size);
console.log('items: full', fullDb.items.size, 'base', baseDb.items.size);
console.log('opportunities: full', fullDb.opportunities.size, 'base', baseDb.opportunities.size);
console.log('areas: full', fullDb.areas.size, 'base', baseDb.areas.size);

// New areas (in full, not in base).
const newAreas = [...fullDb.areas.values()].filter((a) => !baseDb.areas.has(a.id));
console.log('new areas:', newAreas.length);
for (const a of newAreas.sort((x, y) => x.name.localeCompare(y.name))) {
  console.log(`  ${a.id} | ${a.name} | level=${a.level} | members=${a.locationIds.length} | bounds=${a.bounds ? 'yes' : 'no'}`);
}
// New opportunities: which kinds, and which pins.
const newOpps = [...fullDb.opportunities.values()].filter((o) => !baseDb.opportunities.has(o.id));
const byKind = new Map();
for (const o of newOpps) byKind.set(o.kind, (byKind.get(o.kind) ?? 0) + 1);
console.log('new opportunities by kind:', Object.fromEntries(byKind));
// Which pins have an opportunity?
const pinIds = new Set(full.filter((p) => p.id.startsWith('collectible:')).map((p) => p.id));
const opPinKinds = new Map();
for (const o of newOpps) {
  const loc = fullDb.locations.get(o.locationId);
  opPinKinds.set(loc?.tags?.join(',') ?? '?', (opPinKinds.get(loc?.tags?.join(',') ?? '?') ?? 0) + 1);
}
console.log('new-opportunity locations by tags:', Object.fromEntries(opPinKinds));
// Sample a new area's members to sanity-check the names.
const sample = newAreas[0];
if (sample) {
  console.log('sample new area members:', sample.name, sample.locationIds.slice(0, 5));
}
