# AGENTS.md

Working notes for the ViceWire ship procedure (GitHub Pages deploys). The
deploy is: build in a ship worktree, `scripts/ship-deploy.mjs` rsyncs
`dist/` into the `gh-pages` worktree, commits + pushes, then verifies live.
Run the script — do not hand-roll the rsync — so retention and the
post-deploy check cannot be skipped.

## Ship rules

### Build with the subpath base — or no fresh load can run JS (2026-12-01)
Always build with `ATLAS_BASE_PATH=/gta6-leonida-atlas/` and verify the
shipped `index.html`'s asset URLs carry the `/gta6-leonida-atlas/` prefix
before deploying. v0.34.2 was built with base `/` (the clouds lane's
fresh-worktree build missed the env var): its index referenced root-absolute
`/assets/...`, which 404s at `ciaranf3308-star.github.io/assets/...`, so
every fresh load got the unstyled no-JS fallback page. `ship-deploy.mjs`
fails the deploy in phase 0 if `dist/index.html` lacks the prefix — never
bypass that guard.

### Verify the LIVE site in a real browser at the real subpath URL (2026-12-01)
Never verify only a root-served local `dist/` — that is the gap that let
the broken base ship: `/assets/...` resolves fine when dist is served at
root, and fails at the real `/gta6-leonida-atlas/` URL. The post-deploy
check in `ship-deploy.mjs` curls the served shell's own asset URLs exactly
as a browser resolves them, plus the previous bundles and the tile count.
A phone probe must open the real Pages URL, never only localhost.

### Never --delete hashed assets a cached page may still reference (2026-12-01)
Retain EVERY hashed asset referenced by ANY `index.html` in gh-pages
history — not just the last one or two versions. A device was proven to
hold a shell four or more versions old (v0.33.10-or-older after the v0.34.2
ship), so N-1/N-2 retention would not have prevented that failure.
Measured 2026-12-01: 54 deploy shells, 550 hashed files, 98.1 MB one-time,
~2 MB per future deploy. `ship-deploy.mjs` snapshots the full-history set
from gh-pages git history before rsync and restores anything rsync deleted,
byte-exact, hash-verified.

### Fresh worktree tile symlink rule (2026-12-01)
A fresh git worktree has NO graded tiles (gitignored pyramid) — the build
ships 0 tiles. ALWAYS symlink the graded-tile pyramid into a fresh
worktree BEFORE building.

### Verify dist tile count before rsync --delete (2026-12-01)
A ship worktree missing the graded-tiles symlink builds a tile-less dist;
rsync --delete then wipes all 31,528 live tiles from the gh-pages
worktree. Always check the dist tile count — and eyeball the rsync diff —
before any --delete deploy. `ship-deploy.mjs` fails the deploy in phase 0
unless `dist/` holds exactly 31,528 tiles.
