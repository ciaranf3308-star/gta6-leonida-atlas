// Static server for the production build (dist/) with the app's base
// path stripped — the same pattern as check-v0335-shops-demo.mjs.
// Some regression scripts (lane3-geo-labels.mjs on 4340,
// check-v033-import-demo.mjs on IMPORT_DEMO_PORT/4330) expect a
// server already running and do not self-serve; vite preview does NOT
// work here (it serves dist/ at root while the app requests
// /gta6-leonida-atlas/assets/... — the v0.33.6 serving fault).
// Usage: node scripts/serve-dist.mjs [port]  (default 4340)
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE_PATH = '/gta6-leonida-atlas/';
const PORT = Number(process.argv[2] ?? 4340);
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
server.listen(PORT, () => {
  console.log(`serving dist/ at http://127.0.0.1:${PORT}${BASE_PATH}`);
});
