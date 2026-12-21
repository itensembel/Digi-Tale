// Local preview: builds, then serves dist/ at http://localhost:4173
import './build.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const root = resolve('dist');

createServer(async (q, r) => {
  try {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = normalize(join(root, p));
    if (!f.startsWith(root + sep)) throw new Error('outside root');
    const body = await readFile(f);
    r.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch {
    r.writeHead(404).end('Not found');
  }
}).listen(4173, '127.0.0.1', () => console.log('http://localhost:4173'));
