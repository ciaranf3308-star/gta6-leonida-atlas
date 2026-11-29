// QA v0.30.0 — Ask failure modes the lead probe did not cover
// (check-v030-spoiler.mjs already proves the abort-failure fallback
// and Cancel; this proves the other two):
//   (a) dead connection: OpenAI stalls 35 s -> the local answer
//       lands immediately (grace window, <5 s) and the honest
//       "AI answer unavailable" label lands by the ONE shared
//       15 s deadline (v0.33.4), never ~60 s;
//   (b) bad key (401): honest label + local cards, no crash, no
//       key leaked into the UI.
// Self-serves dist/ on port 4349. No key is real (sk-test-fake).
/* global document, window */
import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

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
const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://127.0.0.1:4349');
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith('/gta6-leonida-atlas/')) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice('/gta6-leonida-atlas/'.length) || 'index.html';
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(4349, resolve));
const base = 'http://127.0.0.1:4349/gta6-leonida-atlas/';

const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : ` — ${detail}`}`);
  if (!ok) failures.push(name);
};

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
const page = await context.newPage();
const consoleErrors = [];
page.on('pageerror', (e) => consoleErrors.push(String(e)));
page.on('console', (m) => {
  if (m.type() === 'error') consoleErrors.push(m.text());
});
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', { timeout: 20000 });
await page.waitForTimeout(1500);
const skip = page.getByRole('button', { name: /Skip for now/ });
if ((await skip.count()) > 0) {
  await skip.first().click();
  await page.waitForTimeout(800);
}
const close = page.getByRole('button', { name: 'Close place details' });
if ((await close.count()) > 0) {
  await close.first().click();
  await page.waitForTimeout(800);
}
// Seed a fake key so the app actually calls OpenAI.
await page.evaluate(() => window.localStorage.setItem('leonida-ask-api-key', 'sk-test-fake'));
await page.getByRole('button', { name: 'Ask', exact: true }).click();
await page.waitForSelector('.ask-panel', { timeout: 10000 });

// (a) Dead connection: stall OpenAI 35 s. The v0.33.4 chat has ONE
// shared 15 s deadline (ASK_CHAT_DEADLINE_MS) and a 2.5 s grace
// window (ASK_TOOLS_GRACE_MS): the local finder answer lands at the
// grace window (<5 s), and the honest "AI answer unavailable" label
// patches in when the deadline fires (<20 s). The old behaviour —
// two sequential 30 s model calls, ~60 s before any answer — is
// gone; this check would fail on it (first answer >5 s).
await page.route('**/api.openai.com/**', async (route) => {
  await new Promise((resolve) => setTimeout(resolve, 35000));
  try {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ choices: [{ message: { content: 'Late answer that must never land.' } }] }),
    });
  } catch {
    /* Request already aborted by the app's 15 s deadline — expected. */
  }
});
const beforeTimeout = await page.locator('.ask-message.is-assistant').count();
const t0 = Date.now();
await page.getByPlaceholder('Ask about the map…').fill('Where can I train?');
await page.getByRole('button', { name: 'Send' }).click();
await page.waitForFunction(
  (before) => document.querySelectorAll('.ask-message.is-assistant').length > before,
  beforeTimeout,
  { timeout: 10000 },
);
const elapsedFirst = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`timeout: local answer landed after ${elapsedFirst}s`);
check('(a) timeout: local answer lands fast (<5 s, grace window)', Number(elapsedFirst) < 5, `${elapsedFirst}s`);
check('(a) timeout: local cards still land', (await page.locator('.ask-message.is-assistant .ask-card').count()) > 0);
await page.waitForFunction(
  () => [...document.querySelectorAll('.ask-message.is-assistant')].some((m) => m.textContent?.includes('AI answer unavailable')),
  undefined,
  { timeout: 20000 },
);
const elapsedLabel = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`timeout: honest label landed after ${elapsedLabel}s`);
check('(a) timeout: honest label lands by the single deadline (<20 s)', Number(elapsedLabel) < 20, `${elapsedLabel}s`);
const timeoutText = (await page.locator('.ask-message.is-assistant').last().textContent()) ?? '';
check('(a) timeout: the late AI answer never lands', !timeoutText.includes('Late answer that must never land'));
await page.waitForTimeout(6000);
const afterLate = (await page.locator('.ask-message.is-assistant').last().textContent()) ?? '';
check('(a) timeout: still no late answer 6 s after the stall ends', !afterLate.includes('Late answer that must never land'));
await page.unroute('**/api.openai.com/**');

// (b) Bad key: 401 from OpenAI. The question must be a FRESH ask,
// not a follow-up of (a): (a) settled on gyms, and "Show me a gym
// near Capri" would resolve locally through the follow-up resolver
// (no model call, so no 401 to test). Cards are a new kind, so the
// tools path runs and the key is actually tried.
await page.route('**/api.openai.com/**', (route) =>
  route.fulfill({
    status: 401,
    contentType: 'application/json',
    body: JSON.stringify({ error: { message: 'Incorrect API key provided' } }),
  }),
);
const before401 = await page.locator('.ask-message.is-assistant').count();
await page.getByPlaceholder('Ask about the map…').fill('Show me a card near Capri');
await page.getByRole('button', { name: 'Send' }).click();
await page.waitForFunction(
  (before) => document.querySelectorAll('.ask-message.is-assistant').length > before,
  before401,
  { timeout: 20000 },
);
await page.waitForTimeout(500);
const text401 = (await page.locator('.ask-message.is-assistant').last().textContent()) ?? '';
check('(b) 401: honest label shown', text401.includes('AI answer unavailable'), text401.slice(0, 160));
check('(b) 401: local cards still land', (await page.locator('.ask-message.is-assistant .ask-card').count()) > 0);
check('(b) 401: no key material in the UI', !text401.includes('sk-test-fake'));
check('(b) 401: spinner stops', (await page.locator('.ask-loading').count()) === 0);
await page.unroute('**/api.openai.com/**');

// The browser logs "Failed to load resource: 401" for the
// deliberately-failed OpenAI route — that is the fetch failing, not
// the app failing; the app handled it (honest label + local cards).
// Filter those expected resource errors out of the check.
const realErrors = consoleErrors.filter((e) => !/Failed to load resource.*401/.test(e) && !/api\.openai\.com/.test(e));
check('no console errors (other than the expected 401 resource log)', realErrors.length === 0, realErrors.slice(0, 3).join(' | '));
await browser.close();
server.close();
console.log(failures.length ? `QA ASK: ${failures.length} FAILURES — ${failures.join(', ')}` : 'QA ASK: ALL PASS');
process.exit(failures.length ? 1 : 0);
