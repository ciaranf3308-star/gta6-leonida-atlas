// v0.34.4 top chrome — REPRODUCTION of what the area bar actually does,
// on the BASELINE build (before the top-chrome change). The user says
// "the area thing doesn't even work" — this probe records, step by step,
// what the Leonida pill and the Area button do on a 390px phone.
//
// Usage: node scripts/check-v0344-area-repro.mjs [port] [outPrefix]
// Serves this tree's dist/ on the port (base-stripping server).
/* global document, localStorage */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { probeOut } from './probe-out.mjs';

const PORT = Number(process.argv[2] ?? 4377);
const OUT_PREFIX = process.argv[3] ?? 'v0344';
const OUT = probeOut('v0344-demos');
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE_PATH = '/gta6-leonida-atlas/';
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
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch({ args: ['--disable-dev-shm-usage'] });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const consoleErrors = [];
const failedRequests = [];
const page = await context.newPage();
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

const savedCamera = () =>
  page.evaluate(() => {
    try {
      return JSON.parse(localStorage.getItem('leonida-map-camera-v1') ?? 'null');
    } catch {
      return null;
    }
  });
const breadcrumbText = () =>
  page.evaluate(() => document.querySelector('.area-breadcrumb')?.innerText ?? null);
const crumbTag = () =>
  page.evaluate(() => {
    const el = document.querySelector('.area-crumb.is-current');
    return el ? el.tagName : null;
  });

await page.goto(base, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('.map-hero', { timeout: 30000 });
await page.waitForSelector('.leaflet-tile-loaded', { timeout: 30000 }).catch(() => {});
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}${OUT_PREFIX}-baseline-top.png` });

check('top chrome has all three bars', (await page.locator('.map-search-pill').count()) === 1
  && (await page.locator('.map-filters-button').count()) === 1
  && (await page.locator('.area-selector').count()) >= 1);
check('breadcrumb reads Leonida', (await breadcrumbText())?.trim() === 'Leonida', await breadcrumbText());
const tag = await crumbTag();
check('Leonida pill is a static span, not a button', tag === 'SPAN', `tag=${tag}`);

// 1. Tap the Leonida pill — record what (if anything) changes.
const camBefore = await savedCamera();
const crumbBefore = await breadcrumbText();
await page.locator('.area-crumb.is-current').click({ timeout: 5000 }).catch((e) => {
  console.log(`pill click threw: ${e.message.split('\n')[0]}`);
});
await page.waitForTimeout(1200);
const camAfterPill = await savedCamera();
const crumbAfterPill = await breadcrumbText();
check(
  'tapping the Leonida pill changes nothing',
  JSON.stringify(camBefore) === JSON.stringify(camAfterPill)
    && crumbBefore === crumbAfterPill
    && (await page.locator('.area-search-panel').count()) === 0
    && (await page.locator('.area-page').count()) === 0,
  `camera ${JSON.stringify(camBefore)} -> ${JSON.stringify(camAfterPill)}`,
);
await page.screenshot({ path: `${OUT}${OUT_PREFIX}-baseline-after-pill-tap.png` });

// 2. Tap the Area button — the geo search panel should open.
await page.locator('.area-search-button').click({ timeout: 5000 });
await page.waitForSelector('.area-search-panel', { timeout: 5000 });
check('Area button opens the area search panel', true);
await page.screenshot({ path: `${OUT}${OUT_PREFIX}-baseline-area-search.png` });

// 3. Type a county name and pick it — camera should move, isolation + area page appear.
await page.locator('.area-search-panel input[type="search"]').fill('Kelly');
await page.waitForSelector('.area-search-results li', { timeout: 5000 });
const firstResult = await page.locator('.area-search-results li button strong').first().innerText();
console.log(`first Kelly result: ${firstResult}`);
await page.locator('.area-search-results li button').first().click();
await page.waitForTimeout(2500);
const camAfterKelly = await savedCamera();
const isolationAfterKelly = await page.locator('.isolation-pill').count();
const areaPageAfterKelly = await page.locator('.area-page').count();
const crumbAfterKelly = await breadcrumbText();
console.log(`after Kelly: camera=${JSON.stringify(camAfterKelly)} isolationPills=${isolationAfterKelly} areaPages=${areaPageAfterKelly} crumb=${JSON.stringify(crumbAfterKelly)}`);
check(
  'picking Kelly County moves the camera and opens the area page',
  camAfterKelly !== null
    && JSON.stringify(camAfterKelly) !== JSON.stringify(camBefore)
    && areaPageAfterKelly === 1,
  `camera=${JSON.stringify(camAfterKelly)} areaPages=${areaPageAfterKelly}`,
);
await page.screenshot({ path: `${OUT}${OUT_PREFIX}-baseline-after-kelly.png` });

// 4. The breadcrumb crumb for Leonida is now a button — tap it to go back to the state.
// (Scoped to the hero bar: the area page renders a second, identical
// breadcrumb, so an unscoped locator trips strict mode.)
const leonidaCrumb = page.locator('.map-hero .area-breadcrumb .area-crumb', { hasText: 'Leonida' }).first();
const leonidaTag = await leonidaCrumb.evaluate((el) => el.tagName).catch(() => null);
console.log(`Leonida crumb tag after selection: ${leonidaTag}`);
if (leonidaTag === 'BUTTON') {
  await leonidaCrumb.click({ timeout: 5000 });
  await page.waitForTimeout(2000);
  const camAfterBack = await savedCamera();
  const areaPageAfterBack = await page.locator('.area-page').count();
  console.log(`after Leonida crumb: camera=${JSON.stringify(camAfterBack)} areaPages=${areaPageAfterBack} crumb=${JSON.stringify(await breadcrumbText())}`);
  check(
    'tapping the Leonida crumb returns to the whole of Leonida',
    areaPageAfterBack === 0 && (await breadcrumbText())?.trim() === 'Leonida',
    `areaPages=${areaPageAfterBack}`,
  );
  await page.screenshot({ path: `${OUT}${OUT_PREFIX}-baseline-after-crumb-back.png` });
} else {
  check('Leonida crumb becomes a button after an area is picked', false, `tag=${leonidaTag}`);
}

// 5. An area with no bounds: search a neighbourhood and pick it.
await page.locator('.area-search-button').click({ timeout: 5000 }).catch(() => {});
await page.waitForSelector('.area-search-panel', { timeout: 5000 }).catch(() => {});
await page.locator('.area-search-panel input[type="search"]').fill('Downtown');
await page.waitForSelector('.area-search-results li', { timeout: 5000 }).catch(() => {});
const downtownCount = await page.locator('.area-search-results li').count();
console.log(`Downtown results: ${downtownCount}`);
if (downtownCount > 0) {
  const camBeforeDowntown = await savedCamera();
  await page.locator('.area-search-results li button').first().click();
  await page.waitForTimeout(2500);
  const camAfterDowntown = await savedCamera();
  const areaPageAfterDowntown = await page.locator('.area-page').count();
  console.log(`after Downtown pick: camera ${JSON.stringify(camBeforeDowntown)} -> ${JSON.stringify(camAfterDowntown)} areaPages=${areaPageAfterDowntown}`);
  check(
    'picking a no-bounds area still opens its member list (area page)',
    areaPageAfterDowntown === 1,
    `camera moved=${JSON.stringify(camBeforeDowntown) !== JSON.stringify(camAfterDowntown)} areaPages=${areaPageAfterDowntown}`,
  );
  await page.screenshot({ path: `${OUT}${OUT_PREFIX}-baseline-after-downtown.png` });
} else {
  check('Downtown search returns results', false, '0 results');
}

console.log(`console errors: ${consoleErrors.length}`);
consoleErrors.slice(0, 5).forEach((e) => console.log(`  ERR ${e}`));
console.log(`failed requests: ${failedRequests.length}`);
failedRequests.slice(0, 5).forEach((e) => console.log(`  FAIL ${e}`));

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
await browser.close();
server.close();
process.exit(failed.length ? 1 : 0);
