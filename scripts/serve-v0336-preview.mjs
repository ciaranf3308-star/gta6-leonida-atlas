// Static preview server for a ViceWire production build.
// Serves dist/ under the /gta6-leonida-atlas/ base path (vite preview
// serves dist at the root, NOT under the base — so a browser asking
// for /gta6-leonida-atlas/assets/<bundle>.js gets the SPA fallback
// index.html for document requests and a 404 for script fetches, and
// the app never mounts). This server strips the base prefix, serves
// the real file, and falls back to index.html only for navigations.
//
// Usage: node scripts/serve-v0336-preview.mjs <port>
// (one instance per port: 4330 / 4336 / 4338 — the ports the
// persistent-profile probes expect.)
import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { extname, join } from 'node:path';

const PORT = Number(process.argv[2] ?? 4330);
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
  '.map': 'application/json',
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://127.0.0.1:${PORT}`);
  let path = url.pathname;
  if (!path.startsWith(BASE_PATH)) {
    res.writeHead(404);
    res.end();
    return;
  }
  path = path.slice(BASE_PATH.length) || 'index.html';
  let file = join(DIST, path);
  // SPA fallback for navigations only: a script/style/asset fetch for
  // a missing file must 404 (never serve index.html as a .js).
  const isAsset = /\.(?:js|css|png|jpg|jpeg|webp|svg|woff2?|json|map|ico)$/.test(path);
  if (!existsSync(file)) {
    if (isAsset) {
      res.writeHead(404);
      res.end();
      return;
    }
    file = join(DIST, 'index.html');
  }
  res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`v0336 preview serving ${DIST} on http://127.0.0.1:${PORT}${BASE_PATH}`);
});
