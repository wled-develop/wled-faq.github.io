// Static server for build/client that behaves like GitHub Pages (preview, E2E, Lighthouse):
// exact file, folder → index.html, "/x" → "/x.html", otherwise /404.html with status 404.
//   node scripts/serve.mjs [--port 4173]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const ROOT = join(process.cwd(), 'build', 'client');
// base path of a preview build (G-39): "/<repo>/" like a project page, "/" otherwise
const v = (process.env.BASE_PATH ?? '').trim().replace(/^\/+|\/+$/g, '');
const BASE = v ? `/${v}/` : '/';
const port = Number(process.argv[process.argv.indexOf('--port') + 1]) || 4173;
// a build that stopped half-way would make E2E report misleading failures (T-11)
if (!existsSync(join(ROOT, '.build-complete'))) {
  console.error('build/client ist unvollständig (keine .build-complete). Zuerst: npm run build');
  process.exit(1);
}
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.data': 'text/x-script',
  '.svg': 'image/svg+xml',
};

const isFile = (p) => existsSync(p) && statSync(p).isFile();

createServer((req, res) => {
  const full = decodeURIComponent((req.url ?? '/').split('?')[0]);
  if (BASE !== '/' && full === BASE.slice(0, -1)) return void res.writeHead(301, { Location: BASE }).end();
  // outside the base path GitHub Pages answers with its own 404 (not the site's 404.html)
  if (!full.startsWith(BASE)) return void res.writeHead(404, { 'Content-Type': 'text/plain' }).end('not found');
  const url = '/' + full.slice(BASE.length);
  const file = normalize(join(ROOT, url));
  if (!file.startsWith(ROOT)) return void res.writeHead(400).end();
  let target = null;
  if (isFile(file)) target = file;
  // "/x/" with a trailing slash: normalize() keeps it, statSync on Windows needs the folder path
  else if (existsSync(file) && statSync(file).isDirectory() && isFile(join(file, 'index.html'))) {
    if (!url.endsWith('/')) return void res.writeHead(301, { Location: `${full}/` }).end();
    target = join(file, 'index.html');
  } else if (isFile(`${file}.html`)) target = `${file}.html`;
  const status = target ? 200 : 404;
  target ??= join(ROOT, '404.html');
  res.writeHead(status, { 'Content-Type': TYPES[extname(target)] ?? 'application/octet-stream' });
  createReadStream(target)
    .on('error', (e) => {
      console.error(`${url}: ${e.message}`);
      res.end();
    })
    .pipe(res);
}).listen(port, () => console.log(`serving build/client on http://localhost:${port}${BASE}`));
