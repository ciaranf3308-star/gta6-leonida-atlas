// Kind-gap measurement for the v0.33.1 icons lane: what gameplay pins
// does ViceWire have on the Vespucci Island (Rialto Islands) landmass,
// kind by kind — and what does gtatown show there that we lack?
// Bundled with esbuild (node_modules/.bin/esbuild) and run with node.
import { readFileSync } from 'node:fs';
import { catalogueFromSnapshot } from '../src/data/catalogue';
import { kindForPlace, isPlainResidential, KIND_STYLES } from '../src/features/map/place-icons';
import { GANG_OP_PLACES } from '../src/data/gang-operations';

const snapshot = JSON.parse(
  readFileSync('./public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', 'utf8'),
);
const places = catalogueFromSnapshot(snapshot);

// The Rialto Islands = the three connected islands around the Anthony
// Ross card (512,1155): the vertical Vespucci oval + the east and west
// ovals, joined by causeways. Bbox measured off the graded z5 tiles
// (flood-fill + erosion ladder; the bridges to the mainland are cut
// at erode-11, the inter-island causeways survive). The mainland
// (Vice City) starts east of ~x1500 at this latitude.
const ISLAND = { west: -200, east: 1400, south: 600, north: 1700 };
const onIsland = places.filter(
  (p) =>
    p.position &&
    p.position.x >= ISLAND.west && p.position.x <= ISLAND.east &&
    p.position.y >= ISLAND.south && p.position.y <= ISLAND.north,
);
console.log(`places on island bbox: ${onIsland.length}`);
const byKind = new Map<string, { id: string; title: string; layer: string; x: number; y: number }[]>();
let plainRes = 0;
let unkindedNamed = 0;
for (const p of onIsland) {
  const kind = kindForPlace(p);
  if (kind) {
    const arr = byKind.get(kind) ?? [];
    arr.push({ id: p.id, title: p.title, layer: p.layerId, x: p.position!.x, y: p.position!.y });
    byKind.set(kind, arr);
  } else if (isPlainResidential(p)) {
    plainRes++;
  } else {
    unkindedNamed++;
  }
}
console.log('\n--- KIND GAP on Vespucci Island (bbox) ---');
for (const kind of Object.keys(KIND_STYLES)) {
  const arr = byKind.get(kind) ?? [];
  console.log(`${kind}: ${arr.length}`);
  for (const m of arr) console.log(`    ${m.id} ${m.title} [${m.layer}] (${m.x},${m.y})`);
}
console.log(`plain residential (dots, no icon): ${plainRes}`);
console.log(`unkinded non-residential: ${unkindedNamed}`);

// The 3 Vespucci cards specifically.
console.log('\n--- Vespucci cards ---');
const cards = onIsland.filter((p) => kindForPlace(p) === 'cards');
for (const c of cards) {
  console.log(`${c.id} ${c.title} layer=${c.layerId} pos=(${c.position!.x},${c.position!.y}) evidence=${c.evidence} tags=${c.tags.join(',')}`);
}
// Gang ops on the island (area-known, unpositioned — they render as regions, not pins).
console.log(`\ngang-op places total: ${GANG_OP_PLACES.length}`);

// --- appendix: the 42 unkinded non-residential on the island ---
console.log('\n--- UNKINDED NON-RESIDENTIAL on island ---');
for (const p of onIsland) {
  if (kindForPlace(p) || isPlainResidential(p)) continue;
  console.log(`${p.id} ${p.title} [${p.layerId}] tags=${p.tags.join(',')} evidence=${p.evidence} pos=(${p.position!.x},${p.position!.y})`);
}

// --- appendix 2: app-wide kind counts + pinnability on the island ---
import { isPlacePinnable } from '../src/features/map/pin-visibility';
const appKinds = new Map<string, number>();
for (const p of places) {
  const k = kindForPlace(p) ?? '(none)';
  appKinds.set(k, (appKinds.get(k) ?? 0) + 1);
}
console.log('\n--- APP-WIDE kind counts (catalogue) ---');
for (const [k, n] of [...appKinds.entries()].sort((a, b) => b[1] - a[1])) console.log(`${k}: ${n}`);
console.log(`total catalogue places: ${places.length}`);
console.log('\n--- PINNABLE on island (no AI records) ---');
let pin = 0, notPin = 0;
for (const p of onIsland) {
  if (isPlacePinnable(p, {})) pin++; else notPin++;
}
console.log(`pinnable: ${pin}, not pinnable: ${notPin}`);
const plainPin = onIsland.filter((p) => isPlainResidential(p) && isPlacePinnable(p, {})).length;
console.log(`plain residential pinnable: ${plainPin} of ${plainRes}`);

// --- appendix 3: the 16 pinnable places on the island ---
console.log('\n--- PINNABLE on island (no AI) ---');
for (const p of onIsland) {
  if (!isPlacePinnable(p, {})) continue;
  console.log(`${p.id} ${p.title} [${p.layerId}] kind=${kindForPlace(p) ?? '-'} plainRes=${isPlainResidential(p)} pos=(${p.position!.x},${p.position!.y})`);
}
