// Text-label measurement for the v0.33.2 labels lane: what would
// become canvas TEXT (named non-gameplay places) vs what stays a pin,
// and whether street names can be honestly anchored. Run with tsx.
// Bundled data only — no invented names, no invented positions.
import { readFileSync } from 'node:fs';
import { catalogueFromSnapshot } from '../src/data/catalogue';
import { isUnnamedPlace } from '../src/domain/types';
import { kindForPlace, isPlainResidential } from '../src/features/map/place-icons';

const snapshot = JSON.parse(
  readFileSync('./public/assets/street-leonida/maps/gtadb-landmarks-2e9e194.json', 'utf8'),
);
const places = catalogueFromSnapshot(snapshot);
console.log(`catalogue places: ${places.length}`);

const positioned = places.filter((p) => p.position);
console.log(`positioned: ${positioned.length}`);

// --- Text-candidate classifier (proposed): named, positioned, not
// kinded, not enterable, not my-markers. Split by layer.
const isTextCandidate = (p: (typeof positioned)[number]) =>
  !isUnnamedPlace(p) &&
  kindForPlace(p) === null &&
  !p.tags.includes('enterable') &&
  p.layerId !== 'my-markers';

const byLayer = new Map<string, number>();
const textByLayer = new Map<string, number>();
const kindedByLayer = new Map<string, number>();
const enterableByLayer = new Map<string, number>();
for (const p of positioned) {
  byLayer.set(p.layerId, (byLayer.get(p.layerId) ?? 0) + 1);
  if (kindForPlace(p) !== null) kindedByLayer.set(p.layerId, (kindedByLayer.get(p.layerId) ?? 0) + 1);
  else if (p.tags.includes('enterable')) enterableByLayer.set(p.layerId, (enterableByLayer.get(p.layerId) ?? 0) + 1);
  else if (isTextCandidate(p)) textByLayer.set(p.layerId, (textByLayer.get(p.layerId) ?? 0) + 1);
}
console.log('\n-- positioned by layer (total / kinded / enterable / text-candidate) --');
for (const [layer, total] of [...byLayer.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(
    `${layer}: ${total} / ${kindedByLayer.get(layer) ?? 0} / ${enterableByLayer.get(layer) ?? 0} / ${textByLayer.get(layer) ?? 0}`,
  );
}

// --- Name quality of the 'community' text candidates: first part.
// A name is the first comma-part of the title (the in-game address).
const firstPart = (p: { title: string }) => p.title.split(',')[0]?.trim() ?? '';
const communityText = positioned.filter((p) => p.layerId === 'community' && isTextCandidate(p));
const nameCounts = new Map<string, number>();
for (const p of communityText) nameCounts.set(firstPart(p), (nameCounts.get(firstPart(p)) ?? 0) + 1);
console.log(`\n-- 'community' text candidates: ${communityText.length}, distinct names: ${nameCounts.size}`);
const sortedNames = [...nameCounts.entries()].sort((a, b) => b[1] - a[1]);
console.log('most common first-parts:', JSON.stringify(sortedNames.slice(0, 25)));
const shortNames = sortedNames.filter(([n]) => n.length <= 6);
console.log(`short (<=6 chars) distinct names: ${shortNames.length}, records: ${shortNames.reduce((s, [, c]) => s + c, 0)}`);
console.log('short names:', JSON.stringify(shortNames.slice(0, 40)));

// --- Plain-residential split inside the text candidates.
const plainResText = communityText.filter((p) => isPlainResidential(p));
console.log(`plain-residential among community text candidates: ${plainResText.length}`);

// --- Rialto Islands bbox (the user's view, from measure-kind-gap.ts).
const ISLAND = { west: -200, east: 1400, south: 600, north: 1700 };
const onIsland = positioned.filter(
  (p) =>
    p.position!.x >= ISLAND.west && p.position!.x <= ISLAND.east &&
    p.position!.y >= ISLAND.south && p.position!.y <= ISLAND.north,
);
const islandText = onIsland.filter((p) => isTextCandidate(p));
console.log(`\n-- Rialto Islands bbox: ${onIsland.length} positioned, ${islandText.length} text candidates`);
console.log('island text candidates by layer:', JSON.stringify(
  [...islandText.reduce((m, p) => m.set(p.layerId, (m.get(p.layerId) ?? 0) + 1), new Map<string, number>()).entries()],
));
console.log('island text names:', JSON.stringify(islandText.map((p) => `${firstPart(p)} [${p.layerId}]`).sort()));

// --- 'regions' layer places: what are they?
const regions = positioned.filter((p) => p.layerId === 'regions');
console.log(`\n-- 'regions' layer: ${regions.length} positioned`);
console.log(JSON.stringify(regions.slice(0, 20).map((p) => p.title)));

// --- 'uncertain' named places.
const uncertainNamed = positioned.filter((p) => p.layerId === 'uncertain' && !isUnnamedPlace(p));
console.log(`\n-- 'uncertain' named positioned: ${uncertainNamed.length}`);
console.log(JSON.stringify(uncertainNamed.slice(0, 15).map((p) => `${firstPart(p)} [${p.tags.join(' ')}]`)));

// --- Street tokens: address parts carrying a street suffix.
// The 39 distinct streets (A9 revisit): 228/4,380 records carry one.
const STREET_SUFFIX = /\b(St|Street|Ave|Avenue|Blvd|Boulevard|Cir|Circle|Rd|Road|Ln|Lane|Way|Dr|Drive|Ct|Court|Pl|Place|Ter|Terrace|Hwy|Highway)\b\.?$/i;
const streets = new Map<string, { x: number; y: number; title: string }[]>();
for (const p of positioned) {
  for (const part of p.title.split(',')) {
    const trimmed = part.trim();
    if (STREET_SUFFIX.test(trimmed)) {
      const arr = streets.get(trimmed) ?? [];
      arr.push({ x: p.position!.x, y: p.position!.y, title: p.title });
      streets.set(trimmed, arr);
    }
  }
}
console.log(`\n-- distinct street tokens: ${streets.size}`);
const streetStats = [...streets.entries()].map(([name, pts]) => {
  const xs = pts.map((q) => q.x);
  const ys = pts.map((q) => q.y);
  return {
    name,
    n: pts.length,
    spanX: Math.round(Math.max(...xs) - Math.min(...xs)),
    spanY: Math.round(Math.max(...ys) - Math.min(...ys)),
  };
}).sort((a, b) => b.n - a.n);
console.log('streets by record count (name, n, spanX, spanY in game units):');
for (const s of streetStats) console.log(`  ${s.name}: n=${s.n} span=${s.spanX}x${s.spanY}`);
const totalStreetRecords = streetStats.reduce((s, x) => s + x.n, 0);
console.log(`total street-token records: ${totalStreetRecords}`);

// --- Island text candidates with ids + positions (for the probe). ---
console.log('\n-- island text candidates (id, name, x, y) --');
for (const p of islandText) {
  console.log(`  ${p.id} | ${firstPart(p)} | ${Math.round(p.position!.x)}, ${Math.round(p.position!.y)}`);
}
// --- Named 'community' places at street-zoom density: how many text
// candidates fall inside a 390px-wide viewport at zoom 0.5 (scale
// 2^0.5 px/unit => ~276 units wide, ~546 units tall for 771px)?
// Worst case: densest 276x546 window over the whole map.
const textAll = positioned.filter((p) => p.layerId === 'community' && isTextCandidate(p));
let worst = 0;
let worstAt = '';
for (const p of textAll) {
  const x0 = p.position!.x;
  const y0 = p.position!.y;
  const n = textAll.filter((q) => q.position!.x >= x0 && q.position!.x < x0 + 276 && q.position!.y >= y0 && q.position!.y < y0 + 546).length;
  if (n > worst) { worst = n; worstAt = `${Math.round(x0)},${Math.round(y0)}`; }
}
console.log(`\n-- text candidates total (community): ${textAll.length}; densest 276x546 street-zoom window: ${worst} at ${worstAt}`);
