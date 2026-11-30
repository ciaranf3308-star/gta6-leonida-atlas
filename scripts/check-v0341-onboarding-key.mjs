// v0.33.10 onboarding key (Dean, v1) — a new user without an OpenAI
// key, on a FRESH profile:
//   Phase A (no key): first launch is a clean map with the one hint
//   (no key wall); Ask shows the key onboarding block — the ask, the
//   "Can't get one? Ask Ciaran, he will give it to ya." line, and the
//   clear skip (just ask — the finder works without a key); asking
//   without a key still answers via the finder; the after-ask help
//   text carries the Ciaran line; Settings' Ask key row and the
//   index job's no-key block both carry it.
//   Phase B (fresh profile, no key): paste a key in Ask's inline
//   field — it saves on-device only (localStorage), the line goes
//   away, and it survives a reload.
//   Key storage is NOT changed by this lane: localStorage only,
//   never bundled, logged, committed or exported.
//   Screenshots are the visual-prod proof — the key screens must
//   look finished at 390px, not rough.
//
// Usage: node scripts/check-v0341-onboarding-key.mjs [port] [outPrefix]
// Serves this tree's dist/ on the port (base-stripping server).
/* global localStorage */
import { chromium } from "playwright";
import http from "node:http";
import { createReadStream, existsSync, mkdirSync } from "node:fs";
import { extname, join } from "node:path";

const PORT = Number(process.argv[2] ?? 4375);
const OUT_PREFIX = process.argv[3] ?? "v0341";
const OUT =
  "/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0341-demos/";
mkdirSync(OUT, { recursive: true });
const DIST = new URL("../dist/", import.meta.url).pathname;
const BASE_PATH = "/gta6-leonida-atlas/";
const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};
const CIARAN_LINE = "Can't get one? Ask Ciaran, he will give it to ya.";
const SKIP_LINE = "No key? Just ask anyway";
const TEST_KEY = "sk-test-dean-onboarding";

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${PORT}`);
  let path = decodeURIComponent(url.pathname);
  if (!path.startsWith(BASE_PATH)) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice(BASE_PATH.length) || "index.html";
  const file = join(DIST, path);
  if (!existsSync(file) || !file.startsWith(DIST)) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, {
    "Content-Type": MIME[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, resolve));
const base = `http://127.0.0.1:${PORT}${BASE_PATH}`;

const results = [];
const failures = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures.push(name);
};

let browser = await chromium.launch({ args: ["--disable-dev-shm-usage"] });
async function freshPage() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("requestfailed", (req) => failedRequests.push(req.url()));
  const shot = (name) =>
    page.screenshot({ path: `${OUT}${OUT_PREFIX}-${name}.png` });
  const nav = (label) =>
    page.getByRole("button", { name: new RegExp(`^${label}`, "i") });
  return { context, page, consoleErrors, failedRequests, shot, nav };
}
async function closeContext(ctx) {
  await ctx.context.close();
}
function noRealErrors(consoleErrors, failedRequests) {
  // A "Failed to load resource" console error is the blocked OpenAI
  // call's own noise — it counts only when no OpenAI request was
  // aborted, i.e. when some other resource failed.
  const openAiBlocked = failedRequests.some((url) =>
    url.includes("api.openai.com"),
  );
  return consoleErrors.filter(
    (error) => !(openAiBlocked && error.includes("Failed to load resource")),
  );
}

// ---------- Phase A: fresh profile, no key ----------
{
  const ctx = await freshPage();
  const { page, shot, nav } = ctx;
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', {
    timeout: 20000,
  });
  await page.waitForTimeout(1500);

  check(
    "first launch is a clean map (no key wall, no place sheet)",
    (await page.locator(".place-sheet").count()) === 0,
  );
  // Reachability (collections lane, 2026-11-30): the sidebar — and
  // its footer Settings link — returns null on the Map tab
  // (Sidebar.tsx:837), so a first-run user on the map has no
  // Settings entry there. The key prompt must NOT depend on it: the
  // Ask tab is the route, one tap from first launch. Pin the gap
  // here so a future lane can fix the sidebar; the checks below
  // prove the Ask route works without it.
  check(
    "sidebar Settings link absent on the Map tab (known pre-existing gap)",
    (await page.locator(".sidebar-settings-link").count()) === 0,
  );
  check(
    "first-open hint shows, no key asked on first launch",
    (await page.locator("body").innerText()).includes("Everything is off"),
  );
  await shot("01-first-launch-clean");

  await nav("Ask").click();
  await page.waitForSelector(".ask-panel", { timeout: 10000 });
  const onboarding = page.locator(".ask-key-onboarding");
  await onboarding.waitFor({ timeout: 10000 });
  const onboardingText = await onboarding.innerText();
  check(
    "Ask key onboarding block shows with no key",
    (await onboarding.count()) === 1,
  );
  check(
    "onboarding asks for their own key",
    onboardingText.includes("paste it here"),
  );
  check(
    "onboarding carries the ask-Ciaran line",
    onboardingText.includes(CIARAN_LINE),
    onboardingText.slice(0, 200),
  );
  check(
    "onboarding states the skip plainly",
    onboardingText.includes(SKIP_LINE),
    onboardingText.slice(0, 200),
  );
  check(
    "key input present in the onboarding block",
    (await page.locator("#ask-api-key-inline").count()) === 1,
  );
  await shot("02-ask-no-key");

  // The skip, exercised: ask without a key — the finder answers.
  await page
    .getByPlaceholder("Ask about the map")
    .fill("Nightclub in vice city");
  await page.getByRole("button", { name: "Send" }).click();
  await page.waitForSelector(".ask-cards", { timeout: 15000 });
  await page.waitForTimeout(800);
  const cardsText = (await page.locator(".ask-cards").allInnerTexts()).join(
    "\n",
  );
  check(
    "finder answers without a key (skip works)",
    cardsText.includes("NINE1NINE"),
    cardsText.slice(0, 200),
  );
  const panelText = await page.locator(".ask-panel").innerText();
  check(
    "after-ask help text carries the ask-Ciaran line",
    panelText.includes(CIARAN_LINE),
    panelText.slice(0, 300),
  );
  await shot("03-ask-finder-no-key");

  // Settings, via the Ask panel's own button — the path a new user takes.
  await page.getByRole("button", { name: "Add it in Settings" }).click();
  await page.getByText("ViceWire settings").waitFor({ timeout: 10000 });
  const settingsText = await page.locator(".atlas-dialog").innerText();
  check(
    "Settings Ask key row carries the ask-Ciaran line",
    settingsText.includes(CIARAN_LINE),
  );
  await page.locator("#ask-model").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await shot("04-settings-key");
  await page.locator(".index-no-key").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const indexText = await page.locator(".index-no-key").innerText();
  check(
    "index job no-key block carries the ask-Ciaran line",
    indexText.includes(CIARAN_LINE),
    indexText.slice(0, 200),
  );
  await shot("05-settings-index-no-key");
  const errs = noRealErrors(ctx.consoleErrors, ctx.failedRequests);
  check(
    "no console errors (phase A)",
    errs.length === 0,
    errs.join(" | ").slice(0, 300),
  );
  await closeContext(ctx);
}

// ---------- Phase B: fresh profile, paste a key in Ask ----------
{
  const ctx = await freshPage();
  const { page, shot, nav } = ctx;
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', {
    timeout: 20000,
  });
  await page.waitForTimeout(1200);
  await nav("Ask").click();
  await page.waitForSelector(".ask-key-onboarding", { timeout: 10000 });
  await page.locator("#ask-api-key-inline").fill(TEST_KEY);
  await page.getByRole("button", { name: "Save key" }).click();
  await page.waitForTimeout(800);
  const panelText = await page.locator(".ask-panel").innerText();
  check(
    'key saved — "Key saved on this device" shows',
    panelText.includes("Key saved on this device"),
    panelText.slice(0, 200),
  );
  check(
    "ask-Ciaran line gone once a key is saved",
    !panelText.includes(CIARAN_LINE),
  );
  const stored = await page.evaluate(() =>
    localStorage.getItem("leonida-ask-api-key"),
  );
  check(
    "key stored on-device only (localStorage)",
    stored === TEST_KEY,
    String(stored),
  );
  await shot("06-ask-key-saved");
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForSelector('.leaflet-tile-loaded[src*="tiles/"]', {
    timeout: 20000,
  });
  await page.waitForTimeout(1200);
  await nav("Ask").click();
  await page.waitForSelector(".ask-panel", { timeout: 10000 });
  const reloadedText = await page.locator(".ask-panel").innerText();
  check(
    "key survives reload",
    reloadedText.includes("Key saved on this device"),
    reloadedText.slice(0, 200),
  );
  check(
    "ask-Ciaran line stays gone after reload",
    !reloadedText.includes(CIARAN_LINE),
  );
  const errs = noRealErrors(ctx.consoleErrors, ctx.failedRequests);
  check(
    "no console errors (phase B)",
    errs.length === 0,
    errs.join(" | ").slice(0, 300),
  );
  await closeContext(ctx);
}

await browser.close();
server.close();
console.log(
  `ONBOARDING PROBE: ${results.filter((r) => r.ok).length}/${results.length} PASS`,
);
if (failures.length > 0) {
  console.log(`FAILURES — ${failures.join("; ")}`);
  process.exit(1);
}
