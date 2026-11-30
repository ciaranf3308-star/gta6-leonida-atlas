// Build the unified card-art mapping:
//   meowdb rows (239, from meowdb-mapping.json) +
//   meowdb section figures (6 fronts; 1 unmapped, 4 dups) +
//   GTADB hub fronts (2; 4 dups) +
//   GTADB set-guide photos (5; 1 dup) +
//   Push Square dancer faces (17; 1 dup, 1 unmapped).
// Validates every slot against the checklist; fails loudly on a miss.
// Writes hidden_files/v0337-cardart/MAPPING.json { records, skipped }
// and prints the coverage table.
//   node hidden_files/v0337-cardart/tools/build-mapping.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');

const MEOWDB_PAGE = 'https://meowdb.com/gta6/collectibles/cards';
// The hub article moved on 2026-11-30: the old slug
// gta-6-trading-cards-guide/ 404s ("Article not found."). The article
// is now at gta-6-collectible-cards-locations-guide/ (found via the
// GTADB articles sitemap); same content, same images.
const GTADB_HUB = 'https://gtadb.net/articles/gta-6-collectible-cards-locations-guide/';
const PS_N9N = 'https://www.pushsquare.com/guides/gta-6-nine1nine-dancers-card-locations';
const PS_JOH = 'https://www.pushsquare.com/guides/gta-6-jack-of-hearts-dancers-card-locations';
const PS_DELIGHTS = 'https://www.pushsquare.com/guides/gta-6-delights-dancers-card-locations';

const { CARD_CHECKLIST_ITEMS } = await import(
  path.join(repoRoot, 'src', 'data', 'card-checklist.generated.ts')
);
const slots = CARD_CHECKLIST_ITEMS.filter((s) => s.checklistSlot);
const slotById = new Map(slots.map((s) => [s.id, s]));
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/\$/g, '-')
    .replace(/\./g, '-')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const slotIdFor = (setId, person, variant) =>
  `card-checklist:${setId}:${norm(person)}:${norm(variant)}`;

const records = [];
const skipped = [];
const seen = new Map();
function add(rec) {
  const slot = slotById.get(rec.slotId);
  if (!slot) throw new Error(`NO SUCH SLOT: ${rec.slotId} (${rec.source} ${rec.imageUrl})`);
  const key = `${rec.slotId}|${rec.view}`;
  if (seen.has(key)) {
    skipped.push({ ...rec, reason: `duplicate ${rec.view} for ${rec.slotId} (kept ${seen.get(key).source})` });
    return;
  }
  seen.set(key, rec);
  records.push(rec);
}

// --- 1. meowdb rows ---
const meow = JSON.parse(fs.readFileSync(path.join(laneDir, 'meowdb-mapping.json'), 'utf8'));
for (const [slotId, r] of Object.entries(meow)) {
  add({
    slotId,
    setId: r.setId,
    person: r.person,
    variant: slotById.get(slotId)?.variant ?? r.tier ?? 'standard',
    view: r.back ? 'back' : 'front',
    source: 'meowdb',
    sourceSite: 'NiaMeowDB',
    sourcePage: MEOWDB_PAGE,
    imageUrl: `https://meowdb.com${r.src}`,
    how: r.how,
    note: r.alt,
  });
}
console.log(`meowdb rows: ${Object.keys(meow).length}`);

// --- 2. meowdb section figures (held-up fronts; variant from the in-game toast, read off the image) ---
const figures = [
  {
    setId: 'los-santos-corkers', person: 'Miguel Ayala', variant: 'standard',
    file: 'collect-card-miguel-ayala.webp',
    how: 'section-figure: single slot for this person in the set',
    note: 'Held up at pickup; "Holding the Miguel Ayala baseball card, with Los Santos Corkers 1 / 24 on screen."',
  },
  {
    setId: 'vice-city-manatees', person: 'Tusi Taufua', variant: 'Silver',
    file: 'collect-card-tusi-taufua.webp',
    how: 'section-figure: in-game pickup toast names the variant "(Silver)"',
    note: 'Held up at pickup; toast "+ Tusi Taufua (Silver)". The row image for this slot is back-only; this is its front.',
  },
  {
    setId: 'right-wing-americas-hero', person: 'The Educated Woman', variant: 'White',
    file: 'c22-card-educated-woman.webp',
    how: 'section-figure: in-game pickup toast names the variant "(White)"',
    note: 'Held up on a wooden deck; toast "+ The Educated Woman (White)". Full card visible incl. stats.',
  },
  {
    setId: 'vice-city-club-de-futbol', person: 'Lupin Juarez', variant: 'standard',
    file: 'c22-card-lupin-juarez.webp',
    how: 'section-figure: single slot for this person in the set',
    note: 'Held up at pickup; "Holding the Lupin Juarez goalkeeper card, with Vice City Club de Fútbol 1 / 30 on screen."',
  },
  {
    setId: 'los-santos-panic', person: 'Marquise Bernard', variant: 'standard',
    file: 'c22-card-marquise-bernard.webp',
    how: 'section-figure: single slot for this person in the set',
    note: 'Held up at pickup; "Holding the Marquise Bernard basketball card, with Los Santos Panic 2 / 24 on screen." The row image for this slot is back-only; this is its front.',
  },
  {
    setId: 'liberty-city-penetrators', person: 'Demario Richardson', variant: 'Gold',
    file: 'c22-card-demario-richardson.webp',
    how: 'section-figure: caption names the variant ("the gold Demario Richardson card")',
    note: 'Held up by a store shelf; "Holding the gold Demario Richardson card, with Liberty City Penetrators 1 / 24 on screen."',
  },
];
for (const f of figures) {
  add({
    slotId: slotIdFor(f.setId, f.person, f.variant),
    setId: f.setId, person: f.person, variant: f.variant,
    view: 'front', source: 'meowdb', sourceSite: 'NiaMeowDB', sourcePage: MEOWDB_PAGE,
    imageUrl: `https://meowdb.com/gta6/media/footage/${f.file}`,
    how: f.how, note: f.note,
  });
}
skipped.push({
  file: 'collect-card-angel-cienfuegos.webp',
  reason: 'UNMAPPED: the figure shows Angel Cienfuegos (Blue) — the in-game toast says "(Blue)" — but Blue is an EXTRA, not one of the 480 set slots (the set\'s Angel slots are Light Blue, pink, silver). No slot to map to; image not bundled. Flamingos stays 0/24.',
});
for (const [file, why] of [
  ['c22-card-general-surgeon.webp', 'General Surgeon (Pink) front already mapped from the meowdb row image'],
  ['collect-card-wokester.webp', 'Collections-menu shot shows the Wokester (Blue) card; blue already mapped from the row image'],
  ['collect-card-leroy-rook.webp', 'Pawn-shop sell dialog for Leroy Rook (Silver); silver already mapped from the row image'],
  ['collect-card-laki-maivia.webp', 'Pawn-shop shot of Laki Maivia (Bronze); bronze already mapped from the row image'],
]) {
  skipped.push({ file, reason: `meowdb section figure skipped: ${why}` });
}
skipped.push({
  file: 'c22-card-armando-ibarra.webp',
  reason: 'UNMAPPED: Armando Ibarra Jr. has NO checklist slot in Liberty City Wrath (no slot to map to); image not bundled',
});

// --- 3. GTADB hub fronts (alt text names the card + variant) ---
const hubHtml = fs.readFileSync(path.join(laneDir, 'sources', 'gtadb-hub.html'), 'utf8');
const hubByAlt = new Map();
for (const m of hubHtml.matchAll(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/g)) {
  hubByAlt.set(m[2], m[1]);
}
const hubFronts = [
  { alt: 'Noah Marcus (Gold) card front', setId: 'liberty-city-penetrators', person: 'Noah Marcus', variant: 'Gold' },
  { alt: 'Jesenia (Silver) card front', setId: 'nine1nine-dancers', person: 'Jesenia', variant: 'Silver' },
];
for (const h of hubFronts) {
  const entry = [...hubByAlt.entries()].find(([alt]) => alt.startsWith(h.alt));
  if (!entry) throw new Error(`hub alt not found: ${h.alt}`);
  add({
    slotId: slotIdFor(h.setId, h.person, h.variant),
    setId: h.setId, person: h.person, variant: h.variant,
    view: 'front', source: 'gtadb', sourceSite: 'GTADB',
    sourcePage: GTADB_HUB,
    imageUrl: `https://gtadb.net${entry[1]}`,
    how: 'gtadb hub article: image alt names the card and variant',
    note: entry[0],
  });
}
for (const [alt, why] of [
  ['Collected Los Santos Panic card showing Marquise Bernard in a yellow basketball jersey.', 'front already mapped from the meowdb c22 figure'],
  ['Pricilla Pace (Silver) card front', 'front already mapped from Push Square'],
  ['MonaLi$a (Gold) card front', 'front already mapped from Push Square'],
  ['Laki Maivia Bronze trading card.', 'front already mapped from the meowdb row image'],
]) {
  skipped.push({ alt, reason: `GTADB hub image skipped: ${why}` });
}

// --- 4. GTADB set-guide photos (alts name card, variant, view; "own PS5 capture") ---
const gtadbPhotos = [
  { setId: 'delights-dancers', name: 'Vicki (Standard)', view: 'front', src: '/images/media/derivatives/8a/bb/8abb2ff8-2e04-4f9b-b929-e20f2b4a255c-v1-960.webp', alt: 'Vicki (Standard): card front at Starlet Motel, own PS5 capture.' },
  { setId: 'delights-dancers', name: 'Vicki (Standard)', view: 'back', src: '/images/media/derivatives/aa/64/aa64590a-d608-4bd0-b516-1ac2861b8a84-v1-960.webp', alt: 'Vicki (Standard): card back at Starlet Motel, own PS5 capture.' },
  { setId: 'los-santos-corkers', name: 'Victor Maravilla (Standard)', view: 'front', src: '/images/media/derivatives/b4/45/b4459065-1109-4f1f-9e56-e946c42dca5f-v1-960.webp', alt: 'Victor Maravilla (Standard): card front at Starlet Motel, own PS5 capture.' },
  { setId: 'los-santos-corkers', name: 'Victor Maravilla (Standard)', view: 'back', src: '/images/media/derivatives/9e/e5/9ee535d0-04ea-438c-b2b0-1282de99de07-v1-960.webp', alt: 'Victor Maravilla (Standard): card back at Starlet Motel, own PS5 capture.' },
  { setId: 'ed-comics-universe', name: 'General Surgeon (Pink)', view: 'front', src: '/images/media/derivatives/6d/a2/6da23848-249c-4b83-bf68-e567f01dced2-v1-960.webp', alt: 'General Surgeon (Pink): card front at Scattered Pines, own PS5 capture.' },
  { setId: 'ed-comics-universe', name: 'General Surgeon (Pink)', view: 'back', src: '/images/media/derivatives/4a/20/4a20217e-f61f-46dc-a3b9-7213b07143ab-v1-960.webp', alt: 'General Surgeon (Pink): card back at Scattered Pines, own PS5 capture.' },
];
const gtadbPages = {
  'delights-dancers': 'https://gtadb.net/articles/gta-6-delights-dancers-trading-card-locations/',
  'los-santos-corkers': 'https://gtadb.net/articles/gta-6-los-santos-corkers-trading-card-locations/',
  'ed-comics-universe': 'https://gtadb.net/articles/gta-6-ed-comics-universe-trading-card-locations/',
};
for (const p of gtadbPhotos) {
  const m = p.name.match(/^(.*?)\s*\((.*?)\)\s*$/);
  const person = m ? m[1].trim() : p.name;
  const variant = m ? m[2].trim() : 'standard';
  add({
    slotId: slotIdFor(p.setId, person, variant),
    setId: p.setId, person, variant,
    view: p.view, source: 'gtadb', sourceSite: 'GTADB',
    sourcePage: gtadbPages[p.setId],
    imageUrl: `https://gtadb.net${p.src}`,
    how: 'gtadb set guide: image alt names the card, variant and view ("own PS5 capture")',
    note: p.alt,
  });
}

// --- 5. Push Square dancer faces (face = image after "looks like"; variant from GTADB's variant-labelled location table) ---
const psFaces = [
  { setId: 'nine1nine-dancers', person: 'Aimie', variant: 'Pink', url: 'https://images.pushsquare.com/450e75e2a9653/aimie-card-location-4.900x.jpg', page: PS_N9N, ev: 'PS: Rusty Bucket, Captain\'s Log Room toilet = GTADB "Aimie (Pink): The Rusty Anchor restroom, card on the toilet tank"' },
  { setId: 'nine1nine-dancers', person: 'Braelynn', variant: 'Deep Red', url: 'https://images.pushsquare.com/40f5dd5413110/braelynn-card-location-7.900x.jpg', page: PS_N9N, ev: 'PS: Hoffman Observatory = GTADB "Braelynn (Deep Red): abandoned observatory, beside a magazine"' },
  { setId: 'nine1nine-dancers', person: 'Chrissie', variant: 'Pink', url: 'https://images.pushsquare.com/689c5636fdb4b/7-chrissie-card-location-5.900x.jpg', page: PS_N9N, ev: 'PS: trailer on Baywood Rd, Port Gellhorn, armchair = GTADB "Chrissie (Pink): red mobile home on Baywood Road, cushion of the armchair"' },
  { setId: 'nine1nine-dancers', person: 'Georgia', variant: 'Purple', url: 'https://images.pushsquare.com/1befa91f63229/georgia-card-location-5.900x.jpg', page: PS_N9N, ev: 'PS: Steven Strachan Construction, Sunbelt Hwy, Key Lento = GTADB "Georgia (Purple): Key Lento" + showgamer "Georgia (Purple) — Key Lento: Steven Construction shop"' },
  { setId: 'nine1nine-dancers', person: 'Serena', variant: 'Gold', url: 'https://images.pushsquare.com/1f4860d0d141d/30-serena-card-location-4.900x.jpg', page: PS_N9N, ev: 'PS: southernmost house in Peacock Estates, garage = GTADB "Serena (Gold): garage at the southern Peacock Estates property"' },
  { setId: 'nine1nine-dancers', person: 'Julia', variant: 'Bronze', url: 'https://images.pushsquare.com/e6f0fc51d4689/34-julia-card-location-5.900x.jpg', page: PS_N9N, ev: 'PS: Wild Hog Airfield, small cabin next to the lookout tower = GTADB "Julia (Bronze): Wild Hog Point airfield, small building next to the control tower"' },
  { setId: 'jack-of-hearts-dancers', person: 'Kelly', variant: 'Deep Red', url: 'https://images.pushsquare.com/2db96c092cc07/4-kelly-card-location-5.900x.jpg', page: PS_JOH, ev: 'PS: pink and white trailer, dirt track west of Gellhorn Ave, north Port Gellhorn, bottom drawer = GTADB "Kelly (Deep Red): red-and-white trailer on a side road off Gellhorn Avenue"' },
  { setId: 'jack-of-hearts-dancers', person: 'Brianna Blue', variant: 'Deep Red', url: 'https://images.pushsquare.com/857959bc81638/10-brianna-blue-card-location-5.900x.jpg', page: PS_JOH, ev: 'PS: shed in north-western Pelican Valley, island in Grassrivers = GTADB "Brianna Blue (Red): shelf in the building on the small island in Gullet Marsh/Pelican Valley". GTADB calls this card "Red"; the checklist has no Red SLOT in JoH (Red is an extra) — the red-family slot is Deep Red, same red→deep-red alias the meowdb matcher uses.' },
  { setId: 'jack-of-hearts-dancers', person: 'Malena', variant: 'Pink', url: 'https://images.pushsquare.com/9b90ac03eca32/malena-card-location-6.900x.jpg', page: PS_JOH, ev: 'PS: lookout tower north of Rusty Willis Jr. Hunting Supplies, Mount Kalaga = GTADB "Malena (Pink): fire lookout tower in northeastern Mount Kalaga"' },
  { setId: 'jack-of-hearts-dancers', person: 'Zaria RI RI Luckett', variant: 'Silver', url: 'https://images.pushsquare.com/593b07a082db7/20-zaria-ri-ri-luckett-card-location-5.900x.jpg', page: PS_JOH, ev: 'PS: abandoned yellow train car west of US-9, Port Gellhorn = GTADB "Zaria (Silver): abandoned yellow railway carriage in southern Port Gellhorn"' },
  { setId: 'jack-of-hearts-dancers', person: 'MonaLi$a', variant: 'Gold', url: 'https://images.pushsquare.com/eee6aff1bb172/gta-6-monaliusda-card-location-4.900x.jpg', page: PS_JOH, ev: 'PS: Abismo Key island SE, boat + deck chair = GTADB "MonaLi$a (Gold): ground beside the striped folding chair"; GTADB hub also shows this front' },
  { setId: 'jack-of-hearts-dancers', person: 'Lexi Campbell', variant: 'Gold', url: 'https://images.pushsquare.com/bb45e4d37ee06/27-lexi-campbell-card-location-6.900x.jpg', page: PS_JOH, ev: 'PS: Gellhorn Drive-In, graffiti building, Snap Gun = GTADB "Lexi Campbell (Gold): disused Gellhorn Drive-In, safe in the storage room"' },
  { setId: 'jack-of-hearts-dancers', person: 'Pricilla Pace', variant: 'Silver', url: 'https://images.pushsquare.com/b7f721ad386c3/gta-6-pricilla-pace-card-location-5.900x.jpg', page: PS_JOH, ev: 'PS: Permit Keys island, wooden huts, library hatch = GTADB "Pricilla Pace (Silver): open wooden storage box beneath the beachside steps"; GTADB hub also shows this front' },
  { setId: 'jack-of-hearts-dancers', person: 'Jada Watts', variant: 'Bronze', url: 'https://images.pushsquare.com/8b7137c31a56e/34-jada-watts-card-location-5.900x.jpg', page: PS_JOH, ev: 'PS: small bungalow on Bastion St, Port Gellhorn, bedroom next to bed; GTADB Jada Gold = radio tower, Silver = Bobcat Key beach, so the house card is Bronze (GTADB lists Bronze at a Port Gellhorn house, table beside the bed; street name differs: GTADB says Pennwort St)' },
  { setId: 'delights-dancers', person: 'Harley', variant: 'standard', url: 'https://images.pushsquare.com/07d49b81f2444/3-harley-card-location-5.900x.jpg', page: PS_DELIGHTS, ev: 'PS Delights guide face for Harley; all Delights slots are variant standard' },
  { setId: 'delights-dancers', person: 'Thelma', variant: 'standard', url: 'https://images.pushsquare.com/5e08cad275253/gta-6-thelma-card-location-guide-3.900x.jpg', page: PS_DELIGHTS, ev: 'PS Delights guide face for Thelma; all Delights slots are variant standard' },
  { setId: 'delights-dancers', person: 'Tracy', variant: 'standard', url: 'https://images.pushsquare.com/ab4f5b651f6bd/tracy-card-location-4.900x.jpg', page: PS_DELIGHTS, ev: 'PS Delights guide face for Tracy; all Delights slots are variant standard' },
];
for (const f of psFaces) {
  add({
    slotId: slotIdFor(f.setId, f.person, f.variant),
    setId: f.setId, person: f.person, variant: f.variant,
    view: 'front', source: 'pushsquare', sourceSite: 'Push Square',
    sourcePage: f.page, imageUrl: f.url,
    how: 'pushsquare guide: image after "looks like" in the card section; variant matched by location against GTADB variant table',
    note: f.ev,
  });
}
skipped.push({
  url: 'https://images.pushsquare.com/bba6512eaf9ed/15-officer-xxx-card-location-5.900x.jpg',
  reason: 'UNMAPPED: Officer XXX has NO checklist slot (checklist follows six.mics.dev; GTADB lists Jason instead); image not bundled',
});
skipped.push({
  url: 'https://images.pushsquare.com/05cd1c198bd7d/vicki-card-location-4.900x.jpg',
  reason: 'Push Square Vicki front skipped: front already mapped from the GTADB Delights guide (960px webp, explicitly labelled front)',
});

// local filenames: <setId>--<person-slug>--<variant-slug>-<view>.<ext>
for (const r of records) {
  const ext = r.imageUrl.endsWith('.jpg') ? 'jpg' : 'webp';
  const base = r.slotId.replace('card-checklist:', '').replace(/:/g, '--');
  r.localFile = `public/assets/cards/${r.setId}/${base}-${r.view}.${ext}`;
}

// --- coverage ---
const bySet = new Map();
for (const s of slots) {
  if (!bySet.has(s.setId)) bySet.set(s.setId, { total: 0, front: 0, backOnly: 0, both: 0 });
  bySet.get(s.setId).total++;
}
const slotViews = new Map();
for (const r of records) {
  if (!slotViews.has(r.slotId)) slotViews.set(r.slotId, new Set());
  slotViews.get(r.slotId).add(r.view);
}
for (const [slotId, views] of slotViews) {
  const setId = slotId.split(':')[1];
  const b = bySet.get(setId);
  if (views.has('front') && views.has('back')) { b.front++; b.both++; }
  else if (views.has('front')) b.front++;
  else b.backOnly++;
}
let tFront = 0, tBack = 0, tBoth = 0, tTotal = 0;
console.log('\nCOVERAGE (front / back-only / missing of total):');
for (const [setId, b] of [...bySet.entries()].sort()) {
  const missing = b.total - b.front - b.backOnly;
  tFront += b.front; tBack += b.backOnly; tBoth += b.both; tTotal += b.total;
  console.log(`  ${setId.padEnd(32)} ${String(b.front).padStart(2)}F / ${String(b.backOnly).padStart(2)}B / ${String(missing).padStart(2)} missing of ${b.total}  (${b.both} both)`);
}
console.log(`  TOTAL ${tFront}F / ${tBack}B / ${tTotal - tFront - tBack} missing of ${tTotal}  (${tBoth} both)`);
console.log(`  files to bundle: ${records.length}`);
const bySource = {};
for (const r of records) bySource[r.source] = (bySource[r.source] || 0) + 1;
console.log('  by source:', bySource);
console.log(`  skipped/dups/unmapped recorded: ${skipped.length}`);

fs.writeFileSync(path.join(laneDir, 'MAPPING.json'), JSON.stringify({ records, skipped }, null, 2) + '\n');
console.log('\nwrote MAPPING.json');
