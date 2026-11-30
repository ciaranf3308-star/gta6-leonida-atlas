#!/usr/bin/env node
// v0.33 regression set for the card-art lane. Runs each probe against
// the production build in dist/ and records PASS/FAIL per probe.
//   node hidden_files/v0337-cardart/tools/run-regression.mjs
// Log: hidden_files/v0337-cardart/regression.log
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
  ['cardart', 'scripts/check-v0337-cardart.mjs'],
];

// The card-art probe defaults to port 4330, which the icons ship lane
// now serves from the main tree — run it against a dedicated port
// (CARDART_PORT) with this worktree's own preview server:
//   node scripts/serve-v0336-preview.mjs 4370
//   CARDART_PORT=4370 node scripts/check-v0337-cardart.mjs

const lines = [`v0.33 regression set — ${new Date().toISOString()}`, ''];
for (const [name, rel, ...args] of PROBES) {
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
fs.writeFileSync(logPath, lines.join('\n') + '\n');
console.log(`\nwrote ${logPath}`);
