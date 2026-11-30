// Probe-gate runner (CI move, v0.34.2): the full ViceWire acceptance
// gate in one serial run, against the production build in dist/.
//
// Every probe keeps its own assertions — this runner only serves the
// app, runs each probe in its own process, and reports. Probes run
// SERIALLY (gate-serialisation: never two browser probes at once on
// one box); each probe's own port is free before it starts.
//
// Serving: three base-stripping static servers (serve-dist.mjs) on
// 4330 (harness BASE + cardart/import-demo/gangop/lane3/pillstate/
// r8b), 4336 (demo-c) and 4338 (demo-f-album + demo-small part 1).
// The self-serving probes bring their own server on their own port.
// vite preview is NOT used anywhere here — it serves dist/ at root
// and base-path asset requests 404, which false-fails probes.
//
// Outputs: everything lands under VICEWIRE_PROBE_OUT (CI sets it to
// the workspace probe-gate-out dir; locally it defaults to the
// hidden_files v0342-probe-gate dir). The workflow uploads that dir
// as an artifact. demo-cef runs as evidence only: it is a pre-step-9
// exploratory probe with no pass/fail assertions (it exits 0 by
// construction), so a crash there is reported but does not fail the
// gate — its questions are asserted by demo-c + check-v033-lane-c.
//
// Usage: node scripts/run-probe-gate.mjs
//   (build first: ATLAS_BASE_PATH=/gta6-leonida-atlas/ pnpm build)
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_BASE =
  process.env.VICEWIRE_PROBE_OUT ??
  '/home/hatch/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0342-probe-gate/';
mkdirSync(OUT_BASE, { recursive: true });
process.env.VICEWIRE_PROBE_OUT = OUT_BASE;

if (!existsSync(join(ROOT, 'dist', 'sw.js'))) {
  console.error('FAIL  dist/sw.js is missing — build first: ATLAS_BASE_PATH=/gta6-leonida-atlas/ pnpm build');
  process.exit(2);
}

const PROBE_TIMEOUT_MS = 600_000;

function run(cmd, args, opts = {}) {
  return new Promise((resolve) => {
    const child = spawn(cmd, args, {
      cwd: ROOT,
      stdio: 'inherit',
      env: { ...process.env, ...(opts.env ?? {}) },
    });
    const timer = setTimeout(() => {
      console.error(`TIMEOUT  ${opts.label ?? args.join(' ')} after ${PROBE_TIMEOUT_MS / 1000}s — killing`);
      child.kill('SIGKILL');
    }, opts.timeoutMs ?? PROBE_TIMEOUT_MS);
    child.on('error', (err) => {
      clearTimeout(timer);
      resolve({ code: 1, error: String(err) });
    });
    child.on('exit', (code) => {
      clearTimeout(timer);
      resolve({ code: code ?? 1 });
    });
  });
}

async function waitForHttp(url, label, timeoutMs = 30_000) {
  const start = Date.now();
  for (;;) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // not up yet
    }
    if (Date.now() - start > timeoutMs) {
      console.error(`FAIL  server ${label} did not answer ${url} within ${timeoutMs / 1000}s`);
      return false;
    }
    await new Promise((r) => setTimeout(r, 500));
  }
}

async function waitForPortFree(port, timeoutMs = 15_000) {
  const start = Date.now();
  for (;;) {
    const free = await new Promise((resolve) => {
      const req = fetch(`http://127.0.0.1:${port}/`).then(
        () => resolve(false),
        () => resolve(true),
      );
      setTimeout(() => resolve(true), 1000);
      void req;
    });
    if (free) return true;
    if (Date.now() - start > timeoutMs) return false;
    await new Promise((r) => setTimeout(r, 500));
  }
}

// [name, argv, env, port to confirm free first (self-serving probes), gating?]
const NODE = process.execPath;
const TSX = join(ROOT, 'node_modules', '.bin', 'tsx');
const GATE = [
  ['v026 walk', [NODE, 'scripts/check-v026-app.mjs'], {}, 4331, true],
  ['v030 spoiler', [NODE, 'scripts/check-v030-qa-spoiler.mjs'], {}, 4346, true],
  // lane-a runs in --after mode: the bare (before) run documents the
  // pre-fix state and fails 3 checks by design ("Discover Leonida" /
  // "County art" / index job panel — expected v0.32.1 behaviour). The
  // gate asserts the AFTER state (14/14 on the ship lane).
  ['lane-a', [NODE, 'scripts/check-v033-lane-a.mjs', '--after'], {}, 4345, true],
  ['lane-b', [NODE, 'scripts/check-v033-lane-b.mjs'], {}, 4346, true],
  ['lane-c', [NODE, 'scripts/check-v033-lane-c.mjs'], {}, 4346, true],
  ['lane-d-text', [NODE, 'scripts/check-v033-lane-d-text.mjs'], {}, 4347, true],
  ['lane-d-demo', [NODE, 'scripts/check-v033-lane-d-demo.mjs'], {}, 4348, true],
  ['v0331 icons', [NODE, 'scripts/check-v0331-icons.mjs'], {}, 4347, true],
  ['v0331 killswitch', [NODE, 'scripts/check-v0331-killswitch.mjs'], {}, 4349, true],
  ['v0332 labels', [NODE, 'scripts/check-v0332-labels.mjs'], {}, 4348, true],
  ['v0333 data', [NODE, 'scripts/check-v0333-data.mjs'], {}, 4350, true],
  ['v0334 ask-chat', [NODE, 'scripts/check-v0334-ask-chat.mjs'], {}, 4350, true],
  ['v0335 heistatlas-gap', [TSX, 'scripts/check-v0335-heistatlas-gap.mjs'], {}, 0, true],
  ['v0335 pile', [NODE, 'scripts/check-v0335-pile.mjs', '4352'], {}, 4352, true],
  ['v0335 shops-demo', [NODE, 'scripts/check-v0335-shops-demo.mjs'], {}, 4351, true],
  ['v0337 cardart', [NODE, 'scripts/check-v0337-cardart.mjs'], { CARDART_PORT: '4330' }, 0, true],
  ['v0338 pile', [NODE, 'scripts/check-v0338-pile.mjs', '4356'], {}, 4356, true],
  ['v0339 filters', [NODE, 'scripts/check-v0339-filters.mjs', '4360'], {}, 4360, true],
  ['v033 import-demo', [NODE, 'scripts/check-v033-import-demo.mjs'], { IMPORT_DEMO_PORT: '4330' }, 0, true],
  ['v0341 onboarding-key', [NODE, 'scripts/check-v0341-onboarding-key.mjs', '4375'], {}, 4375, true],
  ['gangop regions', [NODE, 'scripts/demo-gangop-regions.mjs'], { PORT: '4330' }, 0, true],
  ['lane3 banner', [NODE, 'scripts/lane3-banner-probe.mjs'], { LANE3_PORT: '4330' }, 0, true],
  ['gangop pillstate', [NODE, 'scripts/probe-gangop-pillstate.mjs'], { PORT: '4330' }, 0, true],
  ['regions r8b', [NODE, 'scripts/probe-regions-fix-r8b.mjs'], { PORT: '4330' }, 0, true],
  ['demo-c', [NODE, 'scripts/demo-c.mjs'], {}, 0, true],
  ['demo-f-album', [NODE, 'scripts/demo-f-album.mjs'], {}, 0, true],
  ['demo-small', [NODE, 'scripts/demo-small.mjs'], {}, 0, true],
  // Evidence only (see header): no assertions, exits 0 by construction.
  ['demo-cef (evidence only)', [NODE, 'scripts/demo-cef.mjs'], {}, 0, false],
];

const servers = [];
async function startServer(port) {
  const child = spawn(NODE, ['scripts/serve-dist.mjs', String(port)], {
    cwd: ROOT,
    stdio: 'inherit',
    env: process.env,
  });
  servers.push(child);
  const ok = await waitForHttp(`http://127.0.0.1:${port}/gta6-leonida-atlas/`, `serve-dist:${port}`);
  if (!ok) {
    child.kill('SIGKILL');
    return false;
  }
  console.log(`server up: serve-dist on ${port}`);
  return true;
}

const results = [];
let serversOk = true;
for (const port of [4330, 4336, 4338]) {
  if (!(await startServer(port))) {
    serversOk = false;
    break;
  }
}
if (!serversOk) {
  for (const child of servers) child.kill('SIGKILL');
  process.exit(2);
}
try {
  for (const [name, argv, env, port, gating] of GATE) {
    if (port) {
      if (!(await waitForPortFree(port))) {
        console.error(`FAIL  ${name}: port ${port} still busy after the previous probe`);
        results.push({ name, ok: false, seconds: 0, detail: `port ${port} busy` });
        continue;
      }
    }
    console.log(`\n===== ${name} =====`);
    const start = Date.now();
    const { code, error } = await run(argv[0], argv.slice(1), { env, label: name });
    const seconds = Math.round((Date.now() - start) / 1000);
    const ok = code === 0;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} (exit ${code}, ${seconds}s)${error ? ` — ${error}` : ''}`);
    results.push({ name, ok: gating ? ok : true, gating, seconds, exit: code, detail: error ?? '' });
  }
} finally {
  for (const child of servers) child.kill('SIGKILL');
}

const gatingFailed = results.filter((r) => r.gating && !r.ok);
const evidenceFailed = results.filter((r) => !r.gating && !r.ok);
console.log('\n===== PROBE GATE SUMMARY =====');
for (const r of results) {
  console.log(`${r.ok ? 'PASS' : r.gating ? 'FAIL' : 'EVIDENCE-FAIL'}  ${r.name} — ${r.seconds}s (exit ${r.exit})`);
}
console.log(
  `GATE: ${results.filter((r) => r.gating && r.ok).length}/${results.filter((r) => r.gating).length} gating probes passed` +
    (evidenceFailed.length ? `; evidence-only failures (non-gating): ${evidenceFailed.map((r) => r.name).join(', ')}` : ''),
);
writeFileSync(
  join(OUT_BASE, 'gate-summary.json'),
  JSON.stringify({ at: new Date().toISOString(), results }, null, 2),
);
process.exit(gatingFailed.length ? 1 : 0);
