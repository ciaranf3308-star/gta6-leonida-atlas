// ViceWire v0.33.2 text labels — acceptance probe, 390px DPR 2.
//
// Serves dist/ on port 4348 and drives the real app with Playwright
// Chromium, fresh profile, no key.
//
//   node scripts/check-v0332-labels.mjs
//
// What it proves, in the real browser:
//  (a) Rialto Islands at the USER'S zoom (-0.5, centre (510,1147),
//      the zoom-ladder probe's verified centre for his 22:42
//      screenshot), All on, with the 14 island houses seeded as AI
//      'house' records: 16 markers total (2 individual light-blue
//      card pins + the 1 breakable home glyph + 13 import pins), zero dots, zero
//      clusters, zero badges, zero bridge pins (bridges are text
//      now, not pins), and the text layer draws AT the user zoom
//      (fade -1 -> -0.25: alpha 0.67 at -0.5, the 2 bridge names
//      placed — the names are readable at his locked reference
//      framing, per his 00:41 words). No marker sits on a seeded
//      house. No DOM pin tooltips exist anywhere.
//  (b) Street zoom (0.5): the 8 Rialto Islands text candidates,
//      deep-linked one by one — each one's label is placed near
//      its projected spot (within 40px — the placement may nudge
//      up to 20px), no label rect overlaps any pin's 48px box, no
//      two label rects overlap, and tapping a label's centre opens
//      that place's sheet. The 9th island record (L1377 Piano) is
//      'uncertain' — it keeps its pin and gets NO text.
//  Tiles: asserts real graded tiles load (the worktree trap).
//
// UPDATE NOTE (v0.33.4 collectibles import, 2026-11-29): (a) 3 -> 16
// markers — the import pins are correctly on the island now (6
// vehicles, 1 loot-box, 2 magazines, 1 flamingo, 1 drug stash, 1
// watch, 1 Drive Shaft, 1 Book Swap); (b) Redwood Suites (L151) is
// SUPPRESSED by design — the import's Benefactor Schutzen vehicle
// pin sits 71px right of its anchor at the same height, and its
// 48px keep-out clips the ~100px-wide label (a label never covers
// a gameplay pin). 7 of 8 place; the probe asserts the suppression
// + the suppressor for Redwood instead of a placement the design
// forbids here. App behaviour unchanged, only the probe's stale
// expectations move.
//
// Output: hidden_files/v0332-demos/ (v0332-*.png + v0332-checks.json).
// Screenshots must be LOOKED AT, not just logged.
/* global document, localStorage, indexedDB, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const OUT = probeOut('v0332-demos');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const PORT = 4348;
const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};
const BASE_PATH = '/gta6-leonida-atlas/';

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`);
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith(BASE_PATH)) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice(BASE_PATH.length) || 'index.html';
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, resolve));
const base = `http://127.0.0.1:${PORT}${BASE_PATH}`;

const results = [];
function check(name, pass, evidence) {
  results.push({ name, pass, evidence: String(evidence ?? '') });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name} — ${evidence ?? ''}`);
}

// 14 island houses, seeded as AI 'house' records — what the user's
// on-device index job has done on his phone (same seed as the
// v0331 probe). Since v0.33.2 they render NOTHING.
const SEED_HOUSES = ['L791', 'L792', 'L640', 'L641', 'L1206', 'L137', 'L139', 'L712', 'L153', 'L152', 'L1214', 'L135', 'L2626', 'L150'];
// The 8 Rialto Islands text candidates (measured 2026-11-29,
// scripts/measure-text-labels.ts) — named 'community' places.
const ISLAND_TEXT = [
  { id: 'L151', text: 'Redwood Suites', x: 23, y: 1209 },
  { id: 'L422', text: 'Rivo Bridge', x: -107, y: 1067 },
  { id: 'L564', text: 'Bridge', x: 1226, y: 1440 },
  { id: 'L602', text: 'Vice Pass', x: 114, y: 1134 },
  { id: 'L714', text: 'Tennis Court', x: 131, y: 1171 },
  { id: 'L1875', text: 'Bridge', x: 431, y: 1219 },
  { id: 'L1876', text: 'Bridge', x: 663, y: 1284 },
  { id: 'L2731', text: 'Vercetti Estate', x: 906, y: 661 },
];
// Seeded houses in the visible band at the (a) framing.
const VISIBLE_HOUSES_A = [
  { id: 'L791', x: 494.5, y: 1207.5 },
  { id: 'L792', x: 509.6, y: 1220.7 },
  { id: 'L1206', x: 616.6, y: 1292.4 },
];

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
const failedRequests = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('requestfailed', (req) => {
  const url = req.url();
  const err = req.failure()?.errorText ?? '';
  if (err === 'net::ERR_ABORTED' && url.includes('tiles/graded')) return;
  failedRequests.push(`${url} ${err}`);
});

const readMarkers = () =>
  page.evaluate(() => {
    const markers = [...document.querySelectorAll('.atlas-map-marker')];
    return markers.map((m) => {
      const r = m.getBoundingClientRect();
      const face = m.querySelector('.atlas-pin-face, .atlas-cluster-face');
      const svg = face?.querySelector('svg');
      const glyph = svg
        ? (svg.getAttribute('class') ?? '').split(' ').find((c) => c.startsWith('lucide-') && c !== 'lucide')?.replace('lucide-', '') ?? 'none'
        : 'dot';
      return {
        label: m.getAttribute('aria-label') ?? '',
        color: (face?.style.getPropertyValue('--pin-color') || '').toLowerCase(),
        glyph,
        isCluster: m.classList.contains('is-cluster'),
        isDot: m.classList.contains('is-dot') || face?.classList.contains('is-dot') || false,
        hasCountBadge: !!m.querySelector('.atlas-cluster-count'),
        x: Math.round((r.x + r.width / 2) * 10) / 10,
        y: Math.round((r.y + r.height / 2) * 10) / 10,
      };
    });
  });

const readTextLabels = () =>
  page.evaluate(() => {
    const d = window.__vicewireTextLabels;
    return d
      ? { candidates: d.candidates, placed: d.placed, suppressed: d.suppressed, zoom: d.zoom, alpha: d.alpha, labels: d.labels }
      : null;
  });

const getProjection = () =>
  page.evaluate(() => {
    const rect = document.querySelector('.leaflet-container')?.getBoundingClientRect();
    const camera = JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    if (!rect || !camera) return null;
    return {
      left: rect.left,
      top: rect.top,
      w: rect.width,
      h: rect.height,
      cx: camera.center.x,
      cy: camera.center.y,
      zoom: camera.zoom,
      scale: Math.pow(2, camera.zoom),
    };
  });
const project = (proj, x, y) => ({
  x: Math.round((proj.left + proj.w / 2 + (x - proj.cx) * proj.scale) * 10) / 10,
  y: Math.round((proj.top + proj.h / 2 - (y - proj.cy) * proj.scale) * 10) / 10,
});

const savedCamera = () =>
  page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    } catch {
      return null;
    }
  });

async function setZoom(target) {
  for (let i = 0; i < 16; i++) {
    const z = (await savedCamera())?.zoom;
    if (z === undefined || z === null) break;
    if (Math.abs(z - target) < 0.01) return z;
    const btn =
      z < target
        ? page.locator('.atlas-edge-zoom button[aria-label="Zoom in"]')
        : page.locator('.atlas-edge-zoom button[aria-label="Zoom out"]');
    await btn.click().catch(() => {});
    await page.waitForTimeout(600);
  }
  return (await savedCamera())?.zoom;
}

async function seedAiHouses() {
  const seeded = await page.evaluate(async (ids) => {
    const open = () =>
      new Promise((resolve, reject) => {
        const req = indexedDB.open('leonida-atlas-ai');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const db = await open();
    if (!db.objectStoreNames.contains('aiCategories')) return -1;
    const now = new Date().toISOString();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('aiCategories', 'readwrite');
      const store = tx.objectStore('aiCategories');
      for (const placeId of ids) {
        store.put({
          placeId,
          aiCategory: 'house',
          confidence: 0.9,
          reason: 'Probe seed: residential house, typed the way the on-device index job types it.',
          model: 'gpt-4o-mini',
          indexedAt: now,
          status: 'suggested',
          source: 'ai',
        });
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    const count = await new Promise((resolve, reject) => {
      const tx = db.transaction('aiCategories', 'readonly');
      const req = tx.objectStore('aiCategories').count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return count;
  }, SEED_HOUSES);
  return seeded;
}

const shot = (name) => page.screenshot({ path: `${OUT}v0332-${name}.png` });

// v0.33.9: the filter pills are gone — "All on" lives in the left
// slide-out drawer (Filters button); the drawer closes again so the
// map underneath is what the probe measures.
async function turnAllOn() {
  await page.locator('.map-filters-button').click();
  await page.waitForTimeout(500);
  await page.locator('.filter-drawer-actions button', { hasText: 'All on' }).click();
  await page.waitForTimeout(400);
  await page.locator('.map-filter-drawer [aria-label="Close map filters"]').click();
  await page.waitForTimeout(400);
  // Markers settle after the layer change, like the old 2500ms wait.
  await page.waitForTimeout(1500);
}

// ---- clean launch -------------------------------------------------------
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const clean = await readMarkers();
check('clean launch: 0 markers, layers off', clean.length === 0, `total=${clean.length}`);

// ---- seed the index-job houses ------------------------------------------
let seeded = -1;
for (let attempt = 0; attempt < 3 && seeded !== SEED_HOUSES.length; attempt++) {
  await page.waitForTimeout(1000);
  seeded = await seedAiHouses();
}
check(`seed: ${SEED_HOUSES.length} island houses typed as AI house records`, seeded === SEED_HOUSES.length, `seeded=${seeded}`);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(2000);

// ---- (a) the user's view: Rialto at zoom -0.5, All on -------------------
await page.goto(`${base}?place=L2626`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1500);
await page.keyboard.press('Escape');
await page.waitForTimeout(800);
await turnAllOn();
const zoomA = await setZoom(-0.5);
await page.waitForTimeout(2000);
const camA = await savedCamera();
const projA = await getProjection();
const markersA = await readMarkers();
const clustersA = markersA.filter((m) => m.isCluster);
const badgesA = markersA.filter((m) => m.hasCountBadge);
const cardsA = markersA.filter((m) => m.color === '#6fb7e8');
const homesA = markersA.filter((m) => m.glyph === 'home' || m.glyph === 'house');
const dotsA = markersA.filter((m) => m.isDot);
const bridgePinsA = markersA.filter((m) => m.color === '#73cbbb');
const labelsA = await readTextLabels();
const tooltipsA = await page.evaluate(() => document.querySelectorAll('.atlas-place-label').length);
const tilesA = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('.leaflet-tile-pane img')];
  const graded = imgs.filter((img) => (img.getAttribute('src') ?? '').includes('tiles/graded'));
  return { total: imgs.length, graded: graded.length, loaded: graded.filter((img) => img.naturalWidth > 0).length };
});
// No marker sits on a seeded house's spot (<=5px from its projected screen position).
const houseSpotsA = VISIBLE_HOUSES_A.map((d) => {
  const p = project(projA, d.x, d.y);
  const near = markersA.find((m) => Math.hypot(m.x - p.x, m.y - p.y) <= 5);
  return { id: d.id, projected: p, clear: !near, blocking: near?.label ?? null };
});
check('tiles: real graded tiles load', tilesA.loaded > 0, JSON.stringify(tilesA));
check('(a) user zoom reached', zoomA !== null && Math.abs(zoomA - -0.5) < 0.01, `zoom=${zoomA} cam=${JSON.stringify(camA)}`);
// v0.33.9: the count moved 16 -> 18 when the filter pills left —
// the hero shrank 42px (bottom 242 -> 200), so the measured pin
// clamp's top band moved 254 -> 212 and unclamped exactly two
// mid-frame pins: Benefactor Schutzen (box top 249) and Hoop 54
// (box top 220). Both are real import pins, not a visibility leak —
// the layer set and the kind filter (null under All on) are unchanged.
// v0.34.4: the count moves 18 -> 26 now that the hero is gone
// entirely — the top band moved 212 -> 12 and unclamped exactly
// eight more pins, all with box tops in the old band (measured from
// the saved camera (510.5,1147.6) + live map rect, zoom -0.5):
// Jesenia ~171, Grotti Dolce Vita RSX 201, Yellow Loot Box (091)
// 199, Hoop 55 180, Endowed 1 175, Crowex Ambassador 177, Grotti
// Itali RSX (black & white) 151, Calder Dot Matrix Dibnah 122.
// Base control 65/65, this build 63/65 before the re-baseline —
// the only difference is these eight unclamped pins.
check('(a) 26 markers total — 3 cards + 1 home pin + 22 import pins, nothing else', markersA.length === 26, `total=${markersA.length} labels=${JSON.stringify(markersA.map((m) => m.label))}`);
check('(a) ZERO clusters at the user zoom', clustersA.length === 0, `clusters=${clustersA.length}`);
check('(a) ZERO count badges at the user zoom', badgesA.length === 0, `badges=${badgesA.length}`);
check('(a) ZERO dots at the user zoom — houses render nothing', dotsA.length === 0, `dots=${dotsA.length}`);
check('(a) ZERO bridge pins — bridges are text now, not pins', bridgePinsA.length === 0, `bridgePins=${bridgePinsA.length}`);
check(
  '(a) the 3 in-band cards are individual light-blue cards',
  cardsA.length === 3 && cardsA.every((g) => !g.isCluster && g.glyph === 'card') &&
    cardsA.some((g) => g.label.startsWith('Anthony Ross')) &&
    cardsA.some((g) => g.label.startsWith('Noah Marcus')) &&
    cardsA.some((g) => g.label.startsWith('Jesenia')),
  JSON.stringify(cardsA.map((g) => g.label)),
);
check(
  '(a) exactly ONE home glyph — the seeded breakable house, never a cluster',
  homesA.length === 1 && !homesA[0].isCluster && homesA[0].label.includes('Rialto Islands'),
  JSON.stringify(homesA.map((h) => h.label)),
);
check(
  '(a) no marker sits on a seeded house (unnamed houses render nothing)',
  houseSpotsA.every((d) => d.clear),
  JSON.stringify(houseSpotsA),
);
check(
  '(a) text layer draws AT the user zoom (alpha 0.67, the 2 bridge names)',
  labelsA !== null && Math.abs(labelsA.alpha - 2 / 3) < 0.02 && labelsA.placed === 2 &&
    labelsA.labels.every((l) => l.text === 'Bridge'),
  JSON.stringify(labelsA),
);
check('(a) ZERO DOM pin tooltips anywhere — pins are just pins', tooltipsA === 0, `tooltips=${tooltipsA}`);
await shot('a-user-zoom');

// ---- (b) street zoom (0.5): the 8 island text candidates ----------------
let labelChecks = 0;
let labelPlaced = 0;
let labelSuppressed = 0;
for (const cand of ISLAND_TEXT) {
  await page.goto(`${base}?place=${encodeURIComponent(cand.id)}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.place-sheet', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(600);
  await turnAllOn();
  const z = await setZoom(0.5);
  await page.waitForTimeout(2000);
  const proj = await getProjection();
  const markers = await readMarkers();
  const labels = await readTextLabels();
  const placed = labels?.labels.find((l) => l.id === cand.id) ?? null;
  const expected = project(proj, cand.x, cand.y);
  // The diagnostics centres are container points; the projection is
  // page points — compare in container space.
  const distContainer = placed
    ? Math.round(Math.hypot(placed.x - (expected.x - proj.left), placed.y - (expected.y - proj.top)) * 10) / 10
    : null;
  // Label rect vs every pin's 48px box (a ringed pin is 72px — the
  // selected place here has no marker, so 48px is the bound).
  let pinOverlap = null;
  if (placed) {
    const rect = { left: placed.x - placed.w / 2, right: placed.x + placed.w / 2, top: placed.y - placed.h / 2, bottom: placed.y + placed.h / 2 };
    for (const m of markers) {
      const pin = { left: m.x - proj.left - 24, right: m.x - proj.left + 24, top: m.y - proj.top - 24, bottom: m.y - proj.top + 24 };
      if (rect.left < pin.right && rect.right > pin.left && rect.top < pin.bottom && rect.bottom > pin.top) {
        pinOverlap = m.label;
        break;
      }
    }
  }
  // Label rect vs every other placed label rect (4px/2px gap).
  let labelOverlap = null;
  if (placed && labels) {
    const rect = { left: placed.x - placed.w / 2, right: placed.x + placed.w / 2, top: placed.y - placed.h / 2, bottom: placed.y + placed.h / 2 };
    for (const other of labels.labels) {
      if (other.id === cand.id) continue;
      const o = { left: other.x - other.w / 2, right: other.x + other.w / 2, top: other.y - other.h / 2, bottom: other.y + other.h / 2 };
      if (rect.left < o.right + 4 && rect.right > o.left - 4 && rect.top < o.bottom + 2 && rect.bottom > o.top - 2) {
        labelOverlap = other.text;
        break;
      }
    }
  }
  // Tap the label's centre: its sheet opens.
  let tappedSheet = false;
  if (placed) {
    await page.mouse.click(proj.left + placed.x, proj.top + placed.y);
    await page.waitForTimeout(1200);
    tappedSheet = await page.evaluate((name) => {
      const sheet = document.querySelector('.place-sheet');
      return !!sheet && (sheet.textContent ?? '').includes(name);
    }, cand.text);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
  }
  labelChecks++;
  if (placed) labelPlaced++;
  labelSuppressed += labels?.suppressed ?? 0;
  const slug = cand.text.toLowerCase().replace(/ /g, '-');
  check(`(b) ${cand.text} (${cand.id}): street zoom reached`, z !== null && Math.abs(z - 0.5) < 0.01, `zoom=${z}`);
  if (cand.id === 'L151') {
    // Redwood Suites (v0.33.4): the label is SUPPRESSED BY DESIGN —
    // the import's Benefactor Schutzen vehicle pin sits 71px right of
    // its anchor at the same height, and its 48px keep-out clips the
    // ~100px-wide label (a label never covers a gameplay pin). Assert
    // the suppression + the suppressor, not a placement the design
    // forbids here. The label returns on the next pan/zoom.
    const suppressor = markers.find((m) => m.label.startsWith('Benefactor Schutzen'));
    const supDx = suppressor ? Math.round(Math.abs(suppressor.x - expected.x) * 10) / 10 : null;
    const supDy = suppressor ? Math.round(Math.abs(suppressor.y - expected.y) * 10) / 10 : null;
    check(`(b) ${cand.text} (${cand.id}): label SUPPRESSED by a pin keep-out (by design)`, !placed, placed ? `placed at (${placed.x},${placed.y})` : `diagnostics=${JSON.stringify(labels)}`);
    check(`(b) ${cand.text} (${cand.id}): suppressor pin present (Benefactor Schutzen, 71px right, same height)`, !!suppressor && supDx !== null && supDx < 100 && supDy !== null && supDy < 24, suppressor ? `${suppressor.label} dx=${supDx} dy=${supDy}` : 'no Benefactor Schutzen marker');
    await shot(`b-${cand.id.toLowerCase()}-${slug}`);
    continue;
  }
  check(`(b) ${cand.text} (${cand.id}): label placed`, !!placed, placed ? `centre=(${placed.x},${placed.y})` : `diagnostics=${JSON.stringify(labels)}`);
  check(`(b) ${cand.text} (${cand.id}): label near its spot (<=40px)`, distContainer !== null && distContainer <= 40, `distPx=${distContainer} expected=(${expected.x - proj.left},${expected.y - proj.top})`);
  check(`(b) ${cand.text} (${cand.id}): label covers no pin`, pinOverlap === null, pinOverlap ?? 'clear');
  check(`(b) ${cand.text} (${cand.id}): label overlaps no other label`, labelOverlap === null, labelOverlap ?? 'clear');
  check(`(b) ${cand.text} (${cand.id}): tapping the label opens its sheet`, tappedSheet, tappedSheet ? 'sheet open' : 'no sheet');
  await shot(`b-${cand.id.toLowerCase()}-${slug}`);
}
// The 9th island record (L1377 Piano) is 'uncertain' — it keeps its
// pin and gets NO text.
await page.goto(`${base}?place=L1377`, { waitUntil: 'networkidle' });
await page.waitForSelector('.place-sheet', { timeout: 15000 });
await page.waitForTimeout(1200);
await page.keyboard.press('Escape');
await page.waitForTimeout(600);
await turnAllOn();
const zPiano = await setZoom(0.5);
await page.waitForTimeout(2000);
const labelsPiano = await readTextLabels();
const pianoLabel = labelsPiano?.labels.find((l) => l.id === 'L1377') ?? null;
const pianoMarker = (await readMarkers()).find((m) => m.label.includes('Piano'));
check('(b) Piano (L1377, uncertain): street zoom reached', zPiano !== null && Math.abs(zPiano - 0.5) < 0.01, `zoom=${zPiano}`);
check('(b) Piano (L1377, uncertain): NO text label', pianoLabel === null, pianoLabel ? JSON.stringify(pianoLabel) : 'no label');
check('(b) Piano (L1377, uncertain): keeps its pin', !!pianoMarker, pianoMarker ? pianoMarker.label : 'no pin');
await shot('b-l1377-piano');

check('(b) 7 of 8 island text candidates placed (Redwood Suites suppressed by the Benefactor Schutzen pin keep-out, by design)', labelPlaced === 7 && labelChecks === 8, `placed=${labelPlaced}/${labelChecks} suppressedTotal=${labelSuppressed}`);
check('no page errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
check('no failed requests (tile aborts on camera moves excluded)', failedRequests.length === 0, failedRequests.slice(0, 3).join(' | '));

writeFileSync(`${OUT}v0332-checks.json`, JSON.stringify({ results, at: new Date().toISOString() }, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? ` — FAILED: ${failed.map((f) => f.name).join('; ')}` : ''}`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
