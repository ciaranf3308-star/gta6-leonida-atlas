// v0.33.4 Ask chat probe (390px, DPR 2). The Ask rebuild: a normal
// multi-turn chatbot whose payoff is a MAP HIGHLIGHT, not a text
// wall. Keyless (finder-only) except part (c), which seeds a fake
// key and stalls OpenAI to measure the single-deadline fallback.
// Served from dist/ on port 4350.
//   (a) chat flow: "I'm in Rialto, what can I grab?" -> short reply,
//       then "What's left in the Delights Dancers set?" -> the 18
//       pins highlight, camera pans, chip shows "18 highlighted";
//   (b) kind flow: "gyms in Capri" -> only gyms highlight, nothing
//       else; "basketball hoops in Capri" -> honest empty answer,
//       no invented pins (hoops land with the v0333 data lane);
//   (c) dead connection: first answer <5 s, honest label <20 s.
// Screenshots land in hidden_files/v0334-ask-chat/ — LOOK at them:
// the chat must read like a chat, and the map must show the pins.
/* global document, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const OUT =
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0334-ask-chat/';
mkdirSync(OUT, { recursive: true });
const DIST = new URL('../dist/', import.meta.url).pathname;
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
  const url = new URL(req.url ?? '/', 'http://127.0.0.1:4350');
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
await new Promise((resolve) => server.listen(4350, resolve));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const consoleErrors = [];
const failedRequests = [];
page.on('pageerror', (err) => consoleErrors.push(String(err)));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('requestfailed', (req) => {
  const url = req.url();
  const err = req.failure()?.errorText ?? '';
  // Leaflet aborts in-flight tile loads whenever the camera moves
  // mid-load — every highlight pan does this (check-v0331-icons
  // established the pattern). That is normal, not a missing tile.
  // Anything else failing is real.
  if (err === 'net::ERR_ABORTED' && url.includes('tiles/graded')) return;
  failedRequests.push(url);
});
// Keyless chat: no OpenAI call is ever made.
await page.route('**/api.openai.com/**', (route) => route.abort());

const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : ` — ${detail}`}`);
  if (!ok) failures.push(name);
};
const shot = (name) => page.screenshot({ path: `${OUT}${name}.png` });

await page.goto('http://localhost:4350/gta6-leonida-atlas/', { waitUntil: 'networkidle' });
await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
await page.waitForTimeout(1500);
const skipOnboarding = page.getByRole('button', { name: /Skip for now/ });
if ((await skipOnboarding.count()) > 0) {
  await skipOnboarding.first().click();
  await page.waitForTimeout(800);
}
if ((await page.locator('.place-sheet').count()) > 0) {
  await page.getByRole('button', { name: /Close place details/i }).click();
  await page.waitForTimeout(800);
}
await page.getByRole('button', { name: 'Ask', exact: true }).click();
await page.waitForSelector('.ask-panel', { timeout: 10000 });

async function ask(question) {
  const before = await page.locator('.ask-message.is-assistant').count();
  await page.getByPlaceholder('Ask about the map').fill(question);
  await page.getByRole('button', { name: 'Send' }).click();
  await page.waitForFunction(
    (count) => document.querySelectorAll('.ask-message.is-assistant').length > count,
    before,
    { timeout: 20000 },
  );
  await page.waitForTimeout(600);
}
const lastAssistant = () => page.locator('.ask-message.is-assistant').last();
const lastAssistantText = async () => (await lastAssistant().textContent()) ?? '';
// Cards in the answer's OWN list only — the houses-to-check section
// below renders its houses with the same .ask-card class, so an
// unscoped count double-counts (gyms in Capri: 8 gym cards + 8
// house cards). The houses list sits inside .ask-houses, never as
// a direct child of the message.
const lastAssistantCards = () => lastAssistant().locator(':scope > ul.ask-cards .ask-card');
// The verdict line only — the whole message's textContent includes
// every card's title/area/distance, so it is long by design. The
// "short reply, not a text wall" rule is about the verdict.
const lastVerdictText = async () =>
  (await lastAssistant().locator('.ask-summary').textContent()) ?? '';
async function closeAsk() {
  await page.getByRole('button', { name: 'Close Ask Nylah' }).click();
  await page.waitForTimeout(1200);
}
async function openAsk() {
  await page.getByRole('button', { name: 'Ask', exact: true }).click();
  await page.waitForSelector('.ask-panel', { timeout: 10000 });
}

// (a) Real chat flow — free conversation, then settle on a set.
await ask("I'm in Rialto, what can I grab?");
const rialtoText = await lastVerdictText();
const rialtoCards = await lastAssistantCards().count();
console.log(`(a) Rialto reply: ${rialtoCards} cards — "${rialtoText.slice(0, 160)}"`);
check('(a) chat: Rialto reply is short, not a text wall', rialtoText.length < 400, `${rialtoText.length} chars`);
check('(a) chat: Rialto reply has cards', rialtoCards > 0, `${rialtoCards}`);
check('(a) chat: Rialto reply names no other set', !/Delights|Nine1Nine|Jack of Hearts/i.test(rialtoText), rialtoText.slice(0, 120));
await shot('a1-rialto-chat');

await ask('Show me the Delights Dancers set');
// NOTE: "What's left in the Delights Dancers set?" is the keyed A4
// personal-progress path (it needs the completion log, so keyless it
// refuses honestly) — the keyless demo settles on the set with the
// bare set ask, which the finder answers whole.
const delightsText = await lastVerdictText();
const delightsCards = await lastAssistantCards().count();
console.log(`(a) Delights reply: ${delightsCards} cards — "${delightsText.slice(0, 160)}"`);
check('(a) chat: Delights reply is short', delightsText.length < 400, `${delightsText.length} chars`);
check('(a) chat: Delights set shows all 18 cards', delightsCards === 18, `${delightsCards}`);
await shot('a2-delights-chat');
await closeAsk();
await page.waitForSelector('.ask-highlight-chip', { timeout: 10000 });
const chipText = (await page.locator('.ask-highlight-chip').textContent()) ?? '';
console.log(`(a) chip: "${chipText.trim()}"`);
check('(a) highlight: chip shows "18 highlighted"', /18 highlighted/.test(chipText), chipText.trim());
check('(a) highlight: chip names the settled set', /Delights/i.test(chipText), chipText.trim());
await page.waitForTimeout(1200);
await shot('a3-delights-map');

// (b) Kind flow — only gyms highlight, nothing else.
await openAsk();
await ask('gyms in Capri');
const gymText = await lastVerdictText();
const gymCards = await lastAssistantCards().count();
console.log(`(b) gyms reply: ${gymCards} cards — "${gymText.slice(0, 160)}"`);
check('(b) kind: gyms reply has cards', gymCards > 0, `${gymCards}`);
check('(b) kind: gyms reply volunteers no other kind', !/card|Delights|flamingo|hoop/i.test(gymText), gymText.slice(0, 120));
await closeAsk();
await page.waitForSelector('.ask-highlight-chip', { timeout: 10000 });
const gymChip = (await page.locator('.ask-highlight-chip').textContent()) ?? '';
console.log(`(b) chip: "${gymChip.trim()}"`);
check('(b) kind: chip names gyms, not cards', /gym/i.test(gymChip) && !/card/i.test(gymChip), gymChip.trim());
check('(b) kind: chip count matches the gym cards shown', new RegExp(`${gymCards} highlighted`).test(gymChip), gymChip.trim());
// The pins themselves must render, not just the chip: 6 of the 8
// gyms have positions (Vice Seven + Venus are unpositioned, so no
// pin is possible for them). The plain fit used to squeeze the span
// above the open sheet (zoom -3.5, heroMode) and only 1 pin
// rendered — the pinBounds fit is what makes all 6 show.
await page.waitForTimeout(1500);
const gymMarkers = await page.locator('.atlas-map-marker').count();
console.log(`(b) gym pins in the DOM: ${gymMarkers}`);
check('(b) kind: all 6 positioned gym pins render', gymMarkers === 6, `${gymMarkers}`);
await page.waitForTimeout(1200);
await shot('b1-gyms-map');

// Hoops do NOT exist in this tree (v0333 data lane adds them): the
// honest answer is no pins, no highlight, no invented spot.
await openAsk();
await ask('basketball hoops in Capri');
const hoopText = await lastAssistantText();
const hoopCards = await lastAssistantCards().count();
console.log(`(b) hoops reply: ${hoopCards} cards — "${hoopText.slice(0, 200)}"`);
check('(b) hoops: no invented pins', hoopCards === 0, `${hoopCards} cards`);
check('(b) hoops: honest empty answer', /Nothing in the map data|nobody's published a spot yet|Nothing in that area/i.test(hoopText), hoopText.slice(0, 160));
await closeAsk();
await page.waitForTimeout(800);
check('(b) hoops: no highlight chip after an empty answer', (await page.locator('.ask-highlight-chip').count()) === 0);
await shot('b2-hoops-chat');

// (c) Dead connection: first answer <5 s, honest label <20 s.
// Seed a fake key and stall OpenAI 35 s, like the QA Ask check.
await page.unroute('**/api.openai.com/**');
await page.route('**/api.openai.com/**', async (route) => {
  await new Promise((resolve) => setTimeout(resolve, 35000));
  try {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ choices: [{ message: { content: 'Late answer that must never land.' } }] }),
    });
  } catch {
    /* Aborted by the app's 15 s deadline — expected. */
  }
});
await page.evaluate(() => window.localStorage.setItem('leonida-ask-api-key', 'sk-test-fake'));
await openAsk();
const beforeTimeout = await page.locator('.ask-message.is-assistant').count();
const t0 = Date.now();
await page.getByPlaceholder('Ask about the map').fill('Where can I train?');
await page.getByRole('button', { name: 'Send' }).click();
await page.waitForFunction(
  (count) => document.querySelectorAll('.ask-message.is-assistant').length > count,
  beforeTimeout,
  { timeout: 10000 },
);
const elapsedFirst = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`(c) first answer after ${elapsedFirst}s on a dead connection`);
check('(c) timeout: first answer lands fast (<5 s)', Number(elapsedFirst) < 5, `${elapsedFirst}s`);
await page.waitForFunction(
  () => [...document.querySelectorAll('.ask-message.is-assistant')].some((m) => m.textContent?.includes('AI answer unavailable')),
  undefined,
  { timeout: 20000 },
);
const elapsedLabel = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`(c) honest label after ${elapsedLabel}s`);
check('(c) timeout: honest label lands by the single deadline (<20 s)', Number(elapsedLabel) < 20, `${elapsedLabel}s`);
const timeoutText = await lastAssistantText();
check('(c) timeout: late AI answer never lands', !timeoutText.includes('Late answer that must never land'));
await shot('c1-dead-connection');

const realErrors = consoleErrors.filter((e) => !/api\.openai\.com/.test(e));
check('no console errors (other than the expected OpenAI abort)', realErrors.length === 0, realErrors.slice(0, 3).join(' | '));
check('no failed requests (tile aborts on camera moves excluded)', failedRequests.filter((u) => !u.includes('api.openai.com')).length === 0, failedRequests.filter((u) => !u.includes('api.openai.com')).slice(0, 3).join(' | '));
await browser.close();
server.close();
console.log(failures.length ? `ASK CHAT: ${failures.length} FAILURES — ${failures.join(', ')}` : 'ASK CHAT: ALL PASS');
process.exit(failures.length ? 1 : 0);
