/**
 * Redirect targets for pages that are still published on gh-pages but no longer generated
 * (101 positional pages de/tabXfaqY.html and en/tabXfaqY.html from an earlier version).
 * Each old page is matched by its question title to a current question of the same language;
 * nothing is guessed from the file name. Result: data/stale-redirects.json (reviewed data).
 *
 *   npm run map-stale-urls
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import urls from '../data/legacy-urls.json' with { type: 'json' };
import { LANGS, loadFaq, type FaqLang } from '../src/core/content';
import { ghPagesFile } from './lib/legacy';

const faq = loadFaq();
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

const known = new Set<string>(['index.html', 'en.html', 'ru.html', 'ua.html']);
for (const lang of LANGS) {
  known.add(`${lang}/index.html`);
  for (let i = 2; i <= 10; i++) known.add(`${lang}/tab${i}.html`);
  for (const q of faq.questions[lang]) for (const s of [q.slug, ...(q.legacy ?? [])]) known.add(`${lang}/${s}.html`);
}

interface Entry {
  target: string;
  method: 'title' | 'title-similar' | 'category';
  oldTitle: string;
}
const out: Record<string, Entry> = {};
const unresolved: string[] = [];
for (const path of urls.filter((u) => !known.has(u))) {
  const lang = path.split('/')[0] as FaqLang;
  if (!(LANGS as readonly string[]).includes(lang)) {
    unresolved.push(`${path}: keine Sprache`);
    continue;
  }
  const doc = new JSDOM(ghPagesFile(path)).window.document;
  const oldTitle = (doc.querySelector('li[itemprop="mainEntity"] span[itemprop="text"]')?.textContent ?? '').trim();
  const qs = faq.questions[lang];
  const exact = qs.find((q) => norm(q.title) === norm(oldTitle));
  if (exact) {
    out[path] = { target: `${lang}/${exact.slug}.html`, method: 'title', oldTitle };
    continue;
  }
  // small edits of the title over time: word overlap (Jaccard) ≥ 0.6 and clearly the best match
  const words = (s: string) =>
    new Set(
      norm(s)
        .split(' ')
        .filter((w) => w.length > 2),
    );
  const ow = words(oldTitle);
  const scored = qs
    .map((q) => {
      const qw = words(q.title);
      const inter = [...ow].filter((w) => qw.has(w)).length;
      return { q, score: inter / (ow.size + qw.size - inter || 1) };
    })
    .sort((a, b) => b.score - a.score);
  const [best, second] = scored;
  if (best && best.score >= 0.6 && best.score - (second?.score ?? 0) >= 0.15) {
    out[path] = { target: `${lang}/${best.q.slug}.html`, method: 'title-similar', oldTitle };
    continue;
  }
  unresolved.push(`${path}: "${oldTitle}" (beste Übereinstimmung ${best?.q.id} ${best?.score.toFixed(2)})`);
}
writeFileSync(join(import.meta.dirname, '..', 'data', 'stale-redirects.json'), JSON.stringify(out, null, 1) + '\n');
const by = (m: string) => Object.values(out).filter((e) => e.method === m).length;
console.log(
  `${Object.keys(out).length} zugeordnet (Titel exakt ${by('title')}, ähnlich ${by('title-similar')}), ${unresolved.length} offen`,
);
if (unresolved.length) console.log(unresolved.join('\n'));
