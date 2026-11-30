#!/usr/bin/env node
// v0.33 regression set for the collections lane (v0.34.0). Runs each probe
// against the production build in dist/ and records PASS/FAIL per probe.
//   node hidden_files/v0340-collections/tools/run-regression.mjs [names…]
// Log: hidden_files/v0340-collections/regression.log
//
// Serves first (this worktree's dist — the probes that expect a
// server use 4330 / 4336 / 4338):
//   node scripts/serve-v0336-preview.mjs 4330
//   node scripts/serve-v0336-preview.mjs 4336
//   node scripts/serve-v0336-preview.mjs 4338
// Wipe demo-c's shared profile immediately before launch
// (rm -rf ~/.v032-profiles/demo-c*).
// The pile probe is NOT here — pin rendering belongs to the declutter
// lane (v0338), and this build carries the v0.33.7 pile unchanged.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const laneDir = path.resolve(dir, '..');
const repoRoot = path.resolve(laneDir, '..', '..');
const logPath = path.join(laneDir, 'regression.log');

const PROBES = [
  ['icons', 'scripts/check-v0331-icons.mjs'],
  ['lane-a', 'scripts/check-v033-lane-a.mjs', '--after'],
  ['lane-b', 'scripts/check-v033-lane-b.mjs'],
  ['lane-c', 'scripts/check-v033-lane-c.mjs'],
  ['lane-d-demo', 'scripts/check-v033-lane-d-demo.mjs'],
  ['lane-d-text', 'scripts/check-v033-lane-d-text.mjs'],
  ['ask-chat', 'scripts/check-v0334-ask-chat.mjs'],
  ['ask-qa', 'scripts/check-v030-qa-ask.mjs'],
  ['ask-cards', 'scripts/check-v0314-ask-cards.mjs'],
  ['banner', 'scripts/lane3-banner-probe.mjs'],
  ['regions', 'scripts/probe-regions-fix-r8b.mjs'],
  ['demo-c', 'scripts/demo-c.mjs'],
  ['small', 'scripts/demo-small.mjs'],
  ['killswitch', 'scripts/check-v0331-killswitch.mjs'],
  ['labels', 'scripts/check-v0332-labels.mjs'],
  ['v0333', 'scripts/check-v0333-data.mjs'],
  ['import-demo', 'scripts/check-v033-import-demo.mjs'],
  ['shops', 'scripts/check-v0335-shops-demo.mjs'],
  ['cardart', 'scripts/check-v0337-cardart.mjs'],
  // v0.34.0 — the rewritten demos/probes (one Collections flow).
  ['demo-a', 'scripts/demo-a.mjs'],
  ['demo-b', 'scripts/demo-b.mjs'],
  ['demo-d', 'scripts/demo-d.mjs'],
  ['demo-f-album', 'scripts/demo-f-album.mjs'],
  ['demo-f-upload', 'scripts/demo-f-upload.mjs'],
  ['probe-collections-header', 'scripts/probe-collections-header.mjs'],
  ['v0340-collections', 'scripts/check-v0340-collections.mjs'],
];

// The banner / regions / import-demo / cardart probes expect a server
// already running on 4330 (defaults), demo-c on 4336, demo-small on
// 4330 + 4338 — start this worktree's serve-v0336-preview.mjs on
// all three ports first (see header). The stale v0.33.7 ship serves
// that sat on those ports were killed by PID before this lane's
// serves started; do not let a probe run against a stale build.

const lines = [`v0.33 regression set — ${new Date().toISOString()}`, ''];
// Batch mode (restart resilience): pass probe names as argv to run
// only those, e.g. `node run-regression.mjs lane-c lane-d-demo`.
// Each probe's line is console.log'd as it completes, so the stdout
// redirect is the incremental record — a restart loses only the
// in-flight probe, never the finished ones. With no args, all run.
const wanted = new Set(process.argv.slice(2));
const probes = wanted.size ? PROBES.filter(([name]) => wanted.has(name)) : PROBES;
for (const [name, rel, ...args] of probes) {
  const started = Date.now();
  try {
    const out = execFileSync(process.execPath, [path.join(repoRoot, rel), ...args], {
      cwd: repoRoot,
      encoding: 'utf8',
      timeout: 600000,
      maxBuffer: 64 * 1024 * 1024,
    });
    const tail = out.trim().split('\n').slice(-3).join(' | ');
    const line = `PASS ${name} (${((Date.now() - started) / 1000).toFixed(0)}s): ${tail}`;
    console.log(line);
    lines.push(line);
  } catch (e) {
    const out = (e.stdout ?? '') + (e.stderr ?? '');
    const tail = out.trim().split('\n').slice(-6).join(' | ');
    const line = `FAIL ${name} (${((Date.now() - started) / 1000).toFixed(0)}s): ${tail}`;
    console.log(line);
    lines.push(line);
  }
}
lines.push('', 'done');
if (wanted.size) {
  // Batch mode: append, so earlier batches survive in the same log.
  fs.appendFileSync(logPath, lines.join('\n') + '\n');
} else {
  fs.writeFileSync(logPath, lines.join('\n') + '\n');
}
console.log(`\nwrote ${logPath}`);
