// After `react-router build`: prerendered pages for paths ending in ".html" are written as
// "<path>.html/index.html". GitHub Pages must serve them under the old URL "<path>.html" (hard
// rule 1), so each such folder becomes a file. Redirect pages get a canonical link, the language of
// their target and a readable text (S-03). At the end a marker shows that the build is complete.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { counterBootTag } from '../src/shared/counterBoot.ts';

const ROOT = join(process.cwd(), 'build', 'client');
const SITE = 'https://wled-faq.github.io';
const MARKER = join(ROOT, '.build-complete');
// base path of a preview build (G-39); canonical links always point to SITE without it
const v = (process.env.BASE_PATH ?? '').trim().replace(/^\/+|\/+$/g, '');
const BASE = v ? `/${v}/` : '/';
const stripBase = (u) => (u.startsWith(BASE) ? '/' + u.slice(BASE.length) : u);
const HTML_LANG = { de: 'de', en: 'en', ru: 'ru', ua: 'uk' };
const MOVED = {
  de: 'Diese Seite ist umgezogen:',
  en: 'This page has moved:',
  ru: 'Эта страница переехала:',
  ua: 'Ця сторінка переїхала:',
};
// redirect pages count the visit themselves, their target sees this site as referrer (G-23)
const COUNTER_TAG = counterBootTag(BASE) && counterBootTag(BASE) + '\n';
rmSync(MARKER, { force: true });

// with a basename, React Router writes the prerendered pages to build/client/<base>/ while assets
// stay at the root; on GitHub Pages the repo itself provides "/<repo>/", so everything belongs at the root
if (BASE !== '/') {
  const nested = join(ROOT, ...BASE.split('/').filter(Boolean));
  if (!existsSync(nested)) throw new Error(`${nested} fehlt: Build mit BASE_PATH=${BASE}?`);
  for (const name of readdirSync(nested)) {
    rmSync(join(ROOT, name), { recursive: true, force: true });
    renameSync(join(nested, name), join(ROOT, name));
  }
  rmSync(join(ROOT, BASE.split('/').filter(Boolean)[0]), { recursive: true, force: true });
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const redirects = [];
let pages = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.endsWith('.html') && existsSync(join(p, 'index.html'))) {
      const extra = readdirSync(p).filter((n) => n !== 'index.html');
      if (extra.length) throw new Error(`${p}: unerwartete Dateien ${extra.join(', ')}`);
      const html = readFileSync(join(p, 'index.html'), 'utf8');
      rmSync(p, { recursive: true });
      const target = /<meta http-equiv="refresh" content="0;url=([^"]+)">/.exec(html)?.[1];
      if (target) redirects.push({ file: p, target });
      else writeFileSync(p, html);
      pages++;
    } else walk(p);
  }
}
walk(ROOT);

// redirect pages: written after all pages exist, so the title of the target can be shown
for (const { file, target: raw } of redirects) {
  const target = stripBase(raw);
  const lang = target.split('/')[1] ?? 'en';
  const targetHtml = readFileSync(join(ROOT, ...target.split('/')), 'utf8');
  const title = (/<title>([^<]*)<\/title>/.exec(targetHtml)?.[1] ?? target).replace(/ – WLED FAQ$/, '');
  const url = esc(BASE + target.slice(1));
  const canonical = esc(SITE + target);
  writeFileSync(
    file,
    `<!doctype html>
<html lang="${HTML_LANG[lang] ?? 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0;url=${url}">
${COUNTER_TAG}</head>
<body>
<p>${MOVED[lang] ?? MOVED.en} <a href="${url}">${title}</a></p>
</body>
</html>
`,
  );
  rmSync(`${file}.data`, { force: true });
}

// GitHub Pages serves 404.html for every unknown URL; the client router would treat that URL as a
// question page and render the error twice, so the 404 page stays static (theme script kept). Without
// React it counts the visit with the boot script (G-23): a visitor from a dead link who goes on via
// its language links would otherwise not be counted at all.
const notFound = join(ROOT, '404.html');
writeFileSync(
  notFound,
  readFileSync(notFound, 'utf8')
    .replace(/<link rel="modulepreload"[^>]*>/g, '')
    .replace(/<script>(?:(?!<\/script>)[\s\S])*?(?:__reactRouter|history\.state|ReadableStream)(?:(?!<\/script>)[\s\S])*?<\/script>/g, '')
    .replace(/<script type="module"[\s\S]*?<\/script>/g, '')
    .replace(/<!--\/?\$-->/g, '')
    .replace('</head>', `${COUNTER_TAG}</head>`),
);
rmSync(join(ROOT, '404.html.data'), { force: true });
// every path is prerendered; resource routes need no client navigation data
rmSync(join(ROOT, '__spa-fallback.html'), { force: true });
for (const f of ['robots.txt.data', 'sitemap.xml.data', 'en.html.data', 'ru.html.data', 'ua.html.data'])
  rmSync(join(ROOT, f), { force: true });
for (const f of readdirSync(join(ROOT, 'search'))) if (f.endsWith('.data')) rmSync(join(ROOT, 'search', f));
if (!existsSync(join(ROOT, 'index.html'))) throw new Error('build/client/index.html fehlt');
writeFileSync(MARKER, new Date().toISOString() + '\n');
console.log(`flatten-html: ${pages} Seiten als Datei (davon ${redirects.length} Weiterleitungen)`);
