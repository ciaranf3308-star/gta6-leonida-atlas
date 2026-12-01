// scripts/ship-deploy.mjs
//
// Ship the ViceWire production build to GitHub Pages, retaining the hashed
// assets a stale cached shell may still reference.
//
// The deploy is: build in a ship worktree, rsync dist/ into the gh-pages
// worktree, commit + push. A plain `rsync --delete` deletes the previous
// build's hashed entry JS/CSS/chunks — but a cached shell on a user's phone
// (GitHub Pages serves index.html with Cache-Control max-age=600, and the
// service worker is network-first for navigation) still references them,
// so the user gets the unstyled no-JS fallback page. That is what happened
// after v0.34.2: cached v0.34.1/v0.34.0 shells referenced
// index-BAOE2zF5.js / index-Dd5ZZQjb.js, which the ship deleted — and the
// user's saved shell turned out to be v0.33.10-or-older, FOUR or more
// versions back, so retaining just the last one or two versions would NOT
// have prevented it.
//
// This script therefore retains the FULL HISTORY: every hashed asset
// referenced by ANY index.html in gh-pages history (each shell's index.html
// + its entry JS __vite__mapDeps list + url() refs inside the retained
// CSS). Measured 2026-12-01: 54 deploy shells, 550 hashed files, 98.1 MB
// one-time, ~2 MB per future deploy (one new entry bundle + maybe a chunk).
// That is the only rule that provably prevents this class of failure, and
// the cost is small next to the 31,528-tile pyramid already on gh-pages.
//
// How it works:
//   1. BEFORE rsync, snapshot the full-history retain set from gh-pages git
//      history (batched `git cat-file --batch` reads, one process per round).
//   2. rsync --delete as before (with --exclude=.git so the worktree's
//      .git pointer file (not just a .git directory) is never a delete
//      candidate — a worktree's .git is a file, and --exclude=.git/
//      only matches a directory, so --delete removed it (v0.34.3)).
//   3. AFTER rsync, restore any snapshotted file rsync deleted, byte-exact
//      from gh-pages git history (`git show <deploy-commit>:<path>`), and
//      verify each restored file hashes identically to its blob.
//   4. Commit + push gh-pages.
//   5. Verify live: the served shell's own asset URLs resolve (as a browser
//      would resolve them — this also catches a build shipped without the
//      /gta6-leonida-atlas/ base path; v0.34.2 shipped with base `/` and no
//      fresh load could run JS), the previous shells' entry bundles
//      still answer 200, and the tile pyramid is still whole.
//
// Usage (from the ship worktree, after `pnpm build` with
// ATLAS_BASE_PATH=/gta6-leonida-atlas/):
//   node scripts/ship-deploy.mjs --version v0.34.3 --message "what changed"
//   node scripts/ship-deploy.mjs --check-only        # verify live, no deploy
//   node scripts/ship-deploy.mjs --dry-run --version v0.34.3 --message "…"

import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

const SITE_PATH = '/gta6-leonida-atlas';
const TILE_DIR = 'assets/gta6-leonida-atlas/tiles';
const DEFAULT_TILES = 31528;
const DEFAULT_PAGES = '/home/hatch/workspace/gh-pages-worktree';
// A Vite-hashed build asset: basename ends with -<7-8 char hash>.<ext>.
// Content files (card art, tiles, after-hours images) have stable names and
// are re-shipped every deploy, so they are not retention risks.
const HASHED = /-[A-Za-z0-9_-]{7,8}\.[A-Za-z0-9]+$/;

const sleep = (ms) => new Promise((resolvePromise) => setTimeout(resolvePromise, ms));

function fail(message) {
  throw new Error(message);
}

function run(command, args, options = {}) {
  try {
    return execFileSync(command, args, {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
      ...options,
    });
  } catch (error) {
    const detail = error.stderr?.toString().trim() || error.message;
    fail(`${command} ${args.join(' ')} failed: ${detail}`);
  }
}

function httpCode(url) {
  try {
    // -L: GitHub Pages 301s directory URLs without a trailing slash
    // (/about -> /about/); a redirect to a live page is a pass.
    return run('curl', ['-sL', '-o', '/dev/null', '-w', '%{http_code}', '--max-time', '20', url]).trim();
  } catch {
    return '000';
  }
}

function httpBody(url) {
  try {
    return run('curl', ['-sL', '--max-time', '20', url]);
  } catch {
    return '';
  }
}

// A raw src/href from a shell, normalised to a repo-relative path inside
// gh-pages. Returns null for anything that is not under assets/ (nav links,
// external URLs, anchors, the unhashed manifest/icons/favicon).
function normalizeRef(ref) {
  if (!ref || ref.startsWith('http') || ref.startsWith('#') || ref.startsWith('mailto:')) return null;
  let path = ref.replace(/^\/+/, '');
  if (path.startsWith('gta6-leonida-atlas/')) path = path.slice('gta6-leonida-atlas/'.length);
  if (!path.startsWith('assets/')) return null;
  return path;
}

function refsFromHtml(html) {
  const found = new Set();
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const normalized = normalizeRef(match[1]);
    if (normalized) found.add(normalized);
  }
  return found;
}

function entryFromHtml(html) {
  for (const ref of refsFromHtml(html)) {
    if (/^assets\/index-[A-Za-z0-9_-]+\.js$/.test(ref)) return ref;
  }
  return null;
}

function refsFromJs(js) {
  // Broad `assets/…` string scan, top-level files only. The entry bundle
  // also carries catalogue data strings naming content files in subdirs
  // (card art, after-hours images) — those are stable names re-shipped every
  // deploy, not hashed build assets, so subdir strings are not retention
  // risks. Real subdir loads (the maps JSON) come via index.html preload.
  const found = new Set();
  for (const match of js.matchAll(/assets\/[A-Za-z0-9_./-]+/g)) {
    const normalized = normalizeRef(`/${match[0]}`);
    if (normalized && /^assets\/[^/]+$/.test(normalized)) found.add(normalized);
  }
  return found;
}

// The __vite__mapDeps chunk list inside a bundle: the authoritative list of
// chunks that shell can load. Quoted `assets/…` strings from the `m.f=[…]`
// array literal only — never the surrounding data strings.
function mapDepsFromJs(js) {
  const found = new Set();
  for (const match of js.matchAll(/m\.f=\[([^\]]*)\]/g)) {
    for (const inner of match[1].matchAll(/"([^"]+)"/g)) {
      const normalized = normalizeRef(`/${inner[1]}`);
      if (normalized) found.add(normalized);
    }
  }
  return found;
}

function refsFromCss(css) {
  const found = new Set();
  for (const match of css.matchAll(/url\(\s*['"]?([^)'"]+)['"]?\s*\)/g)) {
    const normalized = normalizeRef(match[1]);
    if (normalized) found.add(normalized);
  }
  return found;
}

function gitShow(pagesDir, commit, path) {
  return execFileSync('git', ['-C', pagesDir, 'show', `${commit}:${path}`], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function gitShowBuffer(pagesDir, commit, path) {
  return execFileSync('git', ['-C', pagesDir, 'show', `${commit}:${path}`], {
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

// Read many <commit>:<path> blobs in ONE git process. Returns a Map from
// `${commit}:${path}` to a Buffer, or null for a missing blob.
function batchShow(pagesDir, queries) {
  const keys = queries.map(({ commit, path }) => `${commit}:${path}`);
  const input = Buffer.from(`${keys.join('\n')}\n`, 'utf8');
  const out = execFileSync('git', ['-C', pagesDir, 'cat-file', '--batch'], {
    input,
    maxBuffer: 1024 * 1024 * 1024,
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  const result = new Map();
  let offset = 0;
  for (const key of keys) {
    const newline = out.indexOf(0x0a, offset);
    if (newline === -1) fail(`git cat-file --batch ended early at ${key}`);
    const header = out.subarray(offset, newline).toString('utf8');
    offset = newline + 1;
    if (header.endsWith(' missing')) {
      result.set(key, null);
      continue;
    }
    const match = /^([0-9a-f]{40}) (\w+) (\d+)$/.exec(header);
    if (!match) fail(`unexpected git cat-file header for ${key}: ${header}`);
    const size = Number(match[3]);
    result.set(key, out.subarray(offset, offset + size));
    offset += size + 1; // trailing newline after the contents
  }
  return result;
}

// Same batch read, metadata only: returns a Set of the `${commit}:${path}`
// keys that exist in that commit's tree. A bundle can name a file that was
// never shipped with its shell (e.g. release metadata naming an older
// bundle) — those are not loadable assets and must not enter the retain set.
function batchExists(pagesDir, queries) {
  const keys = queries.map(({ commit, path }) => `${commit}:${path}`);
  const input = Buffer.from(`${keys.join('\n')}\n`, 'utf8');
  const out = execFileSync('git', ['-C', pagesDir, 'cat-file', '--batch-check'], {
    input,
    maxBuffer: 256 * 1024 * 1024,
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  const existing = new Set();
  const lines = out.toString('utf8').split('\n').filter((line) => line.trim());
  // --batch-check answers one line per input line, in order.
  lines.forEach((line, index) => {
    if (!line.endsWith(' missing')) existing.add(keys[index]);
  });
  return existing;
}

// The full-history retain set: every hashed asset referenced by ANY deploy
// shell (index.html) in gh-pages history. `skip` is 0 when HEAD is still the
// old live shell (deploy mode) and 1 when HEAD is already the new live shell
// (check-only: the current shell is verified separately, the retained set is
// everything before it). Returns { sets, union, shellCount } where union
// maps path -> newest commit referencing it.
function snapshot(pagesDir, skip) {
  const commits = run('git', ['-C', pagesDir, 'log', '--format=%H', '--', 'index.html'])
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(skip);
  if (!commits.length) fail('no previous deploy shell found in gh-pages history — nothing to retain');

  // Round 1: every shell's index.html.
  const htmlBlobs = batchShow(
    pagesDir,
    commits.map((commit) => ({ commit, path: 'index.html' })),
  );
  const sets = [];
  for (const commit of commits) {
    const html = htmlBlobs.get(`${commit}:index.html`);
    if (!html) fail(`deploy ${commit.slice(0, 8)} has no index.html in history`);
    const files = new Set(refsFromHtml(html.toString('utf8')));
    const entry = entryFromHtml(html.toString('utf8'));
    if (!entry) fail(`deploy ${commit.slice(0, 8)} has no hashed entry JS in its index.html`);
    files.add(entry);
    sets.push({ commit, short: commit.slice(0, 8), entry, files });
  }

  // Round 2: every shell's entry JS (holds the __vite__mapDeps chunk list).
  const jsBlobs = batchShow(
    pagesDir,
    sets.map((set) => ({ commit: set.commit, path: set.entry })),
  );
  for (const set of sets) {
    const js = jsBlobs.get(`${set.commit}:${set.entry}`);
    if (!js) fail(`cannot read entry ${set.entry} at ${set.short}`);
    const text = js.toString('utf8');
    for (const dep of new Set([...refsFromJs(text), ...mapDepsFromJs(text)])) set.files.add(dep);
  }

  // Round 3: every chunk JS + CSS the shells reference (chunks can reference
  // further assets; CSS url()s name the hashed fonts).
  const round3 = [];
  for (const set of sets) {
    for (const ref of set.files) {
      if (ref.endsWith('.js') || ref.endsWith('.css')) round3.push({ commit: set.commit, path: ref });
    }
  }
  const seen = new Set();
  const deduped = round3.filter((query) => {
    const key = `${query.commit}:${query.path}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const depBlobs = batchShow(pagesDir, deduped);
  for (const set of sets) {
    for (const ref of [...set.files]) {
      const blob = depBlobs.get(`${set.commit}:${ref}`);
      if (!blob) continue;
      const text = blob.toString('utf8');
      const deps = ref.endsWith('.css')
        ? refsFromCss(text)
        : new Set([...refsFromJs(text), ...mapDepsFromJs(text)]);
      for (const dep of deps) set.files.add(dep);
    }
  }

  // Keep hashed build assets that actually exist in that shell's tree;
  // content files are re-shipped every deploy, and phantom references
  // (a bundle naming an older bundle in its metadata) are not loadable.
  const allPairs = [];
  for (const set of sets) {
    for (const file of set.files) allPairs.push({ commit: set.commit, path: file });
  }
  const existing = batchExists(pagesDir, allPairs);
  const union = new Map();
  for (const set of sets) {
    set.files = [...set.files].filter(
      (file) => HASHED.test(basename(file)) && existing.has(`${set.commit}:${file}`),
    );
    for (const file of set.files) {
      if (!union.has(file)) union.set(file, set.commit);
    }
  }
  console.log(`  snapshot: ${sets.length} deploy shells, ${union.size} hashed files retained`);
  return { sets, union, shellCount: sets.length };
}

function countTiles(dir) {
  const root = join(dir, TILE_DIR);
  if (!existsSync(root)) return 0;
  let count = 0;
  const walk = (path) => {
    for (const item of readdirSync(path, { withFileTypes: true })) {
      const full = join(path, item.name);
      if (item.isDirectory()) walk(full);
      else if (item.isFile()) count += 1;
    }
  };
  walk(root);
  return count;
}

function listFiles(dir) {
  const found = [];
  const walk = (path) => {
    for (const item of readdirSync(path, { withFileTypes: true })) {
      const full = join(path, item.name);
      if (item.isDirectory()) walk(full);
      else if (item.isFile()) found.push(relative(dir, full));
    }
  };
  walk(dir);
  return found;
}

function ensurePagesCurrent(pagesDir) {
  run('git', ['-C', pagesDir, 'fetch', 'origin', 'gh-pages']);
  const head = run('git', ['-C', pagesDir, 'rev-parse', 'HEAD']).trim();
  const origin = run('git', ['-C', pagesDir, 'rev-parse', 'FETCH_HEAD']).trim();
  if (head !== origin) {
    fail(
      `gh-pages worktree HEAD (${head.slice(0, 8)}) is not origin/gh-pages (${origin.slice(0, 8)}) — ` +
        'pull the worktree first so the retention snapshot reads the real live shell',
    );
  }
  return head;
}

function restoreRetained(pagesDir, union) {
  let restored = 0;
  let kept = 0;
  for (const [file, commit] of union) {
    const target = join(pagesDir, file);
    if (existsSync(target)) {
      kept += 1;
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, gitShowBuffer(pagesDir, commit, file));
    const blobHash = run('git', ['-C', pagesDir, 'rev-parse', `${commit}:${file}`]).trim();
    const fileHash = run('git', ['-C', pagesDir, 'hash-object', target]).trim();
    if (blobHash !== fileHash) fail(`restored ${file} does not match its ${commit.slice(0, 8)} blob — aborting`);
    restored += 1;
  }
  console.log(`  restore: ${restored} files restored from history, ${kept} already present`);
  return restored;
}

// The post-deploy check. `currentEntry` is the entry JS the new shell must
// serve; `previousEntries` are the retained shells' entry JS files, which
// must still answer 200 (the retention proof).
async function verifyLive({ site, pagesDir, currentEntry, previousEntries, expectedTiles }) {
  const failures = [];
  const origin = site.replace(/\/gta6-leonida-atlas\/?$/, '');
  const check = (label, url, want = '200') => {
    const code = httpCode(url);
    const ok = code === want;
    console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${label}: ${code} ${url}`);
    if (!ok) failures.push(`${label} -> ${code} (want ${want}): ${url}`);
    return ok;
  };

  // 1. The served shell must be the new one (Pages CDN can lag a push).
  let served = '';
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    served = httpBody(`${site}/`);
    if (served.includes(basename(currentEntry))) break;
    console.log(`  wait: served shell is not ${basename(currentEntry)} yet (attempt ${attempt}/6)`);
    await sleep(15000);
  }
  if (!served.includes(basename(currentEntry))) {
    failures.push(`served shell at ${site}/ does not reference ${basename(currentEntry)} after ~90s`);
  }

  // 2. Every asset the served shell references must resolve the way a
  //    browser resolves it (leading / = site origin root). A build shipped
  //    without ATLAS_BASE_PATH references /assets/… and 404s here, even
  //    though the files exist under /gta6-leonida-atlas/assets/….
  const rawRefs = new Set();
  for (const match of served.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const ref = match[1];
    if (ref.startsWith('http') || ref.startsWith('#') || ref.startsWith('mailto:')) continue;
    rawRefs.add(ref);
  }
  for (const ref of [...rawRefs].sort()) {
    const browserUrl = ref.startsWith('/') ? `${origin}${ref}` : `${site}/${ref}`;
    check(`served ref ${ref}`, browserUrl);
  }

  // 3. Retention proof: the previous shells' entry bundles still serve.
  for (const entry of previousEntries) {
    check(`previous bundle ${basename(entry)}`, `${site}/${entry}`);
  }

  // 4. The current bundle serves at its project path.
  check(`current bundle ${basename(currentEntry)}`, `${site}/${currentEntry}`);

  // 5. The tile pyramid is still whole (checked against the pushed tree).
  const liveTiles = Number(
    run('git', ['-C', pagesDir, 'ls-tree', '-r', 'HEAD', '--name-only', '--', TILE_DIR])
      .split('\n')
      .filter(Boolean).length,
  );
  const tilesOk = liveTiles === expectedTiles;
  console.log(`  ${tilesOk ? 'ok  ' : 'FAIL'} tiles: ${liveTiles} (want ${expectedTiles})`);
  if (!tilesOk) failures.push(`tile count ${liveTiles} (want ${expectedTiles})`);

  if (failures.length) {
    console.error('\nPOST-DEPLOY CHECK FAILED:');
    for (const failure of failures) console.error(`  - ${failure}`);
    fail('post-deploy check failed');
  }
  console.log('\nPOST-DEPLOY CHECK PASSED');
}

function parseArgs(argv) {
  const args = {
    dist: './dist',
    pages: DEFAULT_PAGES,
    site: `https://ciaranf3308-star.github.io${SITE_PATH}`,
    tiles: DEFAULT_TILES,
    settle: 15,
    checkOnly: false,
    dryRun: false,
    noPush: false,
    skipVerify: false,
    version: null,
    message: null,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = () => argv[++index] ?? fail(`missing value for ${arg}`);
    if (arg === '--dist') args.dist = next();
    else if (arg === '--pages') args.pages = next();
    else if (arg === '--site') args.site = next().replace(/\/$/, '');
    else if (arg === '--tiles') args.tiles = Number(next());
    else if (arg === '--settle') args.settle = Number(next());
    else if (arg === '--version') args.version = next();
    else if (arg === '--message') args.message = next();
    else if (arg === '--check-only') args.checkOnly = true;
    else if (arg === '--dry-run') args.dryRun = true;
    else if (arg === '--no-push') args.noPush = true;
    else if (arg === '--skip-verify') args.skipVerify = true;
    else fail(`unknown argument: ${arg}`);
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const distDir = resolve(args.dist);
  const pagesDir = resolve(args.pages);

  if (args.checkOnly) {
    console.log('check-only: verifying live site, no deploy');
    ensurePagesCurrent(pagesDir);
    const snap = snapshot(pagesDir, 1);
    const headHtml = gitShow(pagesDir, 'HEAD', 'index.html');
    const currentEntry = entryFromHtml(headHtml);
    if (!currentEntry) fail('live HEAD index.html has no hashed entry JS');
    const previousEntries = [...new Set(snap.sets.map((set) => set.entry))];
    await verifyLive({
      site: args.site,
      pagesDir,
      currentEntry,
      previousEntries,
      expectedTiles: args.tiles,
    });
    return;
  }

  if (!args.version || !/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(args.version)) {
    fail('--version vX.Y.Z is required (e.g. --version v0.34.3)');
  }
  if (!args.message) fail('--message is required (e.g. --message "what changed")');

  // Phase 0 — guards. Fail before anything is rsynced or deleted.
  console.log('phase 0: guards');
  const distIndex = join(distDir, 'index.html');
  if (!existsSync(distIndex)) fail(`no dist/index.html at ${distIndex} — run pnpm build first`);
  const distHtml = readFileSync(distIndex, 'utf8');
  const distEntry = entryFromHtml(distHtml);
  if (!distEntry) fail('dist/index.html has no hashed entry JS — the build is not a production bundle');
  if (!distHtml.includes(`${SITE_PATH}/assets/index-`)) {
    fail(
      'dist/index.html references /assets/… without the /gta6-leonida-atlas/ base path — ' +
        'rebuild with ATLAS_BASE_PATH=/gta6-leonida-atlas/ (v0.34.2 shipped without it and no fresh load could run JS)',
    );
  }
  const distTiles = countTiles(distDir);
  if (distTiles !== args.tiles) {
    fail(
      `dist tile count is ${distTiles} (want ${args.tiles}) — ` +
        'do not ship: symlink the graded-tile pyramid into the worktree first (see AGENTS.md)',
    );
  }
  console.log(`  ok: dist entry ${distEntry}, ${distTiles} tiles, base path present`);
  if (run('git', ['-C', pagesDir, 'status', '--porcelain']).trim()) {
    fail('gh-pages worktree is not clean — commit or stash its changes first');
  }
  ensurePagesCurrent(pagesDir);

  // Phase 1 — snapshot the full-history retain set before anything is deleted.
  console.log('phase 1: snapshot full-history retain set');
  const snap = snapshot(pagesDir, 0);

  if (args.dryRun) {
    const distFiles = new Set(listFiles(distDir));
    const wouldRestore = [...snap.union.keys()].filter((file) => !distFiles.has(file));
    console.log('dry-run: no changes made');
    console.log(`  would rsync ${distDir}/ -> ${pagesDir}/ (--delete, --exclude=.git)`);
    console.log(`  would restore ${wouldRestore.length} retained files rsync would delete`);
    for (const file of wouldRestore.slice(0, 20)) console.log(`    ${file}`);
    if (wouldRestore.length > 20) console.log(`    … +${wouldRestore.length - 20} more`);
    return;
  }

  // Phase 2 — rsync as before.
  console.log('phase 2: rsync dist/ -> gh-pages worktree');
  run('rsync', ['-a', '--delete', '--exclude=.git', `${distDir}/`, `${pagesDir}/`]);

  // Phase 3 — restore what rsync deleted.
  console.log('phase 3: restore retained hashed assets');
  restoreRetained(pagesDir, snap.union);

  // Phase 4 — commit + push.
  console.log('phase 4: commit + push gh-pages');
  run('git', ['-C', pagesDir, 'add', '-A']);
  if (!run('git', ['-C', pagesDir, 'status', '--porcelain']).trim()) {
    fail('nothing changed in the gh-pages worktree after rsync — refusing to push an empty deploy');
  }
  const subject =
    `${args.version}: ${args.message} (${basename(distEntry)}; ` +
    `retained ${snap.union.size} hashed assets from ${snap.shellCount} deploy shells, full history)`;
  run('git', ['-C', pagesDir, 'commit', '-m', subject]);
  const deployed = run('git', ['-C', pagesDir, 'rev-parse', 'HEAD']).trim();
  console.log(`  committed ${deployed.slice(0, 8)}: ${subject}`);
  if (args.noPush) {
    console.log('  --no-push: not pushing. Run --check-only after you push.');
    return;
  }
  run('git', ['-C', pagesDir, 'push', 'origin', 'HEAD:gh-pages']);
  console.log('  pushed origin/gh-pages');

  // Phase 5 — post-deploy check (cannot be skipped in a real deploy).
  if (args.skipVerify) {
    console.log('phase 5: skipped (--skip-verify; sandbox use only)');
    return;
  }
  console.log(`phase 5: post-deploy check (settling ${args.settle}s)`);
  await sleep(args.settle * 1000);
  const previousEntries = [...new Set(snap.sets.map((set) => set.entry))];
  await verifyLive({
    site: args.site,
    pagesDir,
    currentEntry: distEntry,
    previousEntries,
    expectedTiles: args.tiles,
  });
}

main().catch((error) => {
  console.error(`\nSHIP-DEPLOY FAILED: ${error.message}`);
  process.exit(1);
});
