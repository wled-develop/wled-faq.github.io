import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import contentDates from '../../data/content-dates.json' with { type: 'json' };
import alts from '../../data/picture-alt.json' with { type: 'json' };
import pictures from '../../data/pictures.json' with { type: 'json' };
import legacyUrls from '../../data/legacy-urls.json' with { type: 'json' };
import publishedUrls from '../../data/published-urls.json' with { type: 'json' };
import { pageMeta } from '../../src/app/lib/seo';
import { CATEGORIES, LANGS, loadFaq, validate } from '../../src/core/content';
import { applyAutoLinks, plainText, renderMarkdown, summarize } from '../../src/core/markdown';
import { categoryUrl, prerenderPaths, resolvePage } from '../../src/core/paths';
import { pageData } from '../../src/app/lib/faq.server';
import { loader as sitemap } from '../../src/app/routes/sitemap';
import { contentHashes, localDate, nextDates } from '../../scripts/lib/dates';

const faq = loadFaq();
const paths = new Set(prerenderPaths(faq));

describe('URL preservation (FAQ-01, hard rule 1)', () => {
  it('every page ever published on gh-pages is generated (page or redirect)', () => {
    const missing = legacyUrls.map((u) => `/${u}`).filter((u) => u !== '/index.html' && !paths.has(u));
    expect(missing).toEqual([]);
    expect(legacyUrls.length).toBeGreaterThan(300);
  });

  it('every page published since the relaunch is still generated (N-03)', () => {
    expect(publishedUrls.filter((u) => !paths.has(`/${u}`))).toEqual([]);
  });

  it('every generated page is recorded, otherwise run `npm run record-urls` (N-03)', () => {
    const recorded = new Set([...legacyUrls, ...publishedUrls].map((u) => `/${u}`));
    expect([...paths].filter((p) => p.endsWith('.html') && p !== '/404.html' && !recorded.has(p))).toEqual([]);
  });

  it('legacy slugs redirect to the current page of the same question', () => {
    expect(resolvePage(faq, 'ru', 'tab1faq2.html')).toEqual({ kind: 'redirect', to: '/ru/What_password_has_WLED_AP.html' });
    expect(resolvePage(faq, 'de', 'tab1faq1.html')).toEqual({
      kind: 'redirect',
      to: '/de/Was_sind_die_haeufigsten_Fehler_bei_der_Inbetriebnahme_von_WLED.html',
    });
    expect(resolvePage(faq, 'de', 'Welches_Password_hat_WLED_AP.html')).toEqual({ kind: 'question', lang: 'de', id: 'ap-password' });
    expect(resolvePage(faq, 'de', 'index.html')).toEqual({ kind: 'overview', lang: 'de' });
    expect(resolvePage(faq, 'de', 'tab10.html')).toEqual({ kind: 'category', lang: 'de', category: 'known-issues' });
    // since all questions are translated (owner decision 5), RU has the category known-issues as well
    expect(resolvePage(faq, 'ru', 'tab10.html')).toEqual({ kind: 'category', lang: 'ru', category: 'known-issues' });
    expect(resolvePage(faq, 'xx', 'index.html')).toEqual({ kind: 'missing' });
  });

  it('redirect targets exist as pages', () => {
    for (const p of paths) {
      const [, lang, page] = p.split('/');
      const r = resolvePage(faq, lang, page);
      if (r.kind === 'redirect') expect(paths.has(r.to), `${p} → ${r.to}`).toBe(true);
    }
  });
});

describe('content rules (FAQ-04)', () => {
  it('has the same question ids in every language as in German, except untranslated ones', () => {
    const de = new Set(faq.questions.de.map((q) => q.id));
    for (const lang of LANGS) for (const q of faq.questions[lang]) expect(de.has(q.id), `${lang}/${q.id}`).toBe(true);
    expect(faq.questions.de.length).toBe(69);
    expect(faq.questions.en.length).toBe(69);
  });

  it('every category of every language has a name and contiguous order', () => {
    for (const lang of LANGS)
      for (const c of CATEGORIES) {
        const qs = faq.questions[lang].filter((q) => q.category === c);
        if (qs.length) expect(faq.meta[lang].categories[c], `${lang}/${c}`).toBeTruthy();
        expect(qs.map((q) => q.order)).toEqual(qs.map((_, i) => i + 1));
      }
  });

  it('pictures used in answers exist, have dimensions and an alt text in every language', () => {
    const used = new Set(
      LANGS.flatMap((l) => faq.questions[l].flatMap((q) => [...q.html.matchAll(/\/pictures\/(pic\d+)\.webp/g)].map((m) => m[1]!))),
    );
    for (const p of used) {
      expect(pictures[p as keyof typeof pictures], p).toBeTruthy();
      for (const l of LANGS) expect((alts as Record<string, Record<string, string>>)[p]?.[l], `${p} ${l}`).toBeTruthy();
    }
    for (const lang of LANGS)
      for (const q of faq.questions[lang]) expect(q.html, `${lang}/${q.id}`).not.toMatch(/<img(?![^>]*alt="[^"]+")/);
  });

  it('answers have at most one shop link (04-shop-verweise: modest references)', () => {
    for (const lang of LANGS)
      for (const q of faq.questions[lang]) {
        const shop = [...q.html.matchAll(/href="https:\/\/shop\.myhome-control\.de[^"]*"/g)].length;
        expect(shop, `${lang}/${q.id}`).toBeLessThanOrEqual(1);
      }
  });

  it('every answer has a description for search results', () => {
    for (const lang of LANGS) for (const q of faq.questions[lang]) expect(q.description.length, `${lang}/${q.id}`).toBeGreaterThan(30);
  });
});

describe('markdown rendering', () => {
  it('links terms of the central link map once, never inside existing links', () => {
    const html = applyAutoLinks('<p>Mit dem WLED Calculator und <a href="x">WLED Calculator</a></p>');
    expect(html).toBe('<p>Mit dem <a href="https://wled-calculator.github.io">WLED Calculator</a> und <a href="x">WLED Calculator</a></p>');
    expect(applyAutoLinks('<p>WLED Compile Helper</p>')).toContain('>WLED Online Compiler</a>');
  });

  it('links a term only at its first occurrence and never inside code (N-18)', () => {
    const twice = applyAutoLinks('<p>WLED Calculator hier, WLED Calculator dort</p>');
    expect(twice.match(/<a /g)).toHaveLength(1);
    expect(twice).toMatch(/^<p><a [^>]+>WLED Calculator<\/a> hier, WLED Calculator dort<\/p>$/);
    expect(applyAutoLinks('<p><code>WLED Calculator</code></p>')).toBe('<p><code>WLED Calculator</code></p>');
    expect(applyAutoLinks('<p>Der WLED Calculatorbereich</p>')).not.toContain('<a ');
  });

  it('renders pictures with size, lazy loading and alt text; wide tables scroll in a box', () => {
    const html = renderMarkdown('![](pic4)\n\n| a | b |\n|---|---|\n| 1 | 2 |', 'de');
    expect(html).toMatch(/<img src="\/pictures\/pic4\.webp" alt="[^"]+" width="\d+" height="\d+" loading="lazy"/);
    expect(html).toContain('<div class="table-responsive" tabindex="0" role="region" aria-label="Tabelle"><table>');
    expect(html).toMatch(/<figure class="faq-figure"><a class="faq-zoom" href="\/pictures\/pic4\.webp"/);
  });

  it('does not turn placeholders into links and keeps plain text readable', () => {
    expect(renderMarkdown('Adresse http://YourWLEDIP/edit öffnen', 'de')).not.toContain('<a ');
    expect(plainText('<p>A &amp; B</p><ul><li>x</li></ul>')).toBe('A & B x');
    expect(summarize('Erster Satz ist hier. ' + 'x '.repeat(100))).toBe('Erster Satz ist hier. ' + 'x '.repeat(66).trim() + ' …');
  });
});

describe('search engine metadata (F5)', () => {
  it('question pages have title, description, canonical, hreflang (uk for Ukrainian) and JSON-LD', () => {
    const r = resolvePage(faq, 'ua', 'What_password_has_WLED_AP.html');
    if (r.kind !== 'question') throw new Error('not a question');
    const meta = pageMeta(pageData(r));
    const links = meta.filter((m) => 'tagName' in m) as { rel: string; href: string; hrefLang?: string }[];
    expect(links.find((l) => l.rel === 'canonical')?.href).toBe('https://wled-faq.github.io/ua/What_password_has_WLED_AP.html');
    expect(links.filter((l) => l.rel === 'alternate').map((l) => l.hrefLang)).toEqual(['de', 'en', 'ru', 'uk', 'x-default']);
    const ld = meta
      .filter((m) => 'script:ld+json' in m)
      .map((m) => (m as { 'script:ld+json': { '@type': string } })['script:ld+json']['@type']);
    expect(ld).toEqual(['BreadcrumbList', 'FAQPage']);
    expect(meta.find((m) => 'name' in m && m.name === 'description')).toBeTruthy();
  });

  it('every question is translated into every language (owner decision 5)', () => {
    for (const lang of LANGS) {
      const d = pageData({ kind: 'overview', lang });
      if (d.view.kind !== 'overview') throw new Error();
      expect(
        d.view.untranslated.map((q) => q.id),
        lang,
      ).toEqual([]);
    }
  });
});

describe('sitemap dates and link preview (TODO 29)', () => {
  const dates = contentDates as Record<string, { date: string; hash: string }>;

  it('dates every answer and language text; changed content needs "npm run record-changes"', () => {
    const recorded = Object.fromEntries(Object.entries(dates).map(([k, v]) => [k, v.hash]));
    expect(recorded).toEqual(contentHashes(loadFaq()));
    for (const { date } of Object.values(dates)) expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('gives every sitemap entry the date of its content', async () => {
    const xml = await sitemap().text();
    const urls = xml.match(/<url>[\s\S]*?<\/url>/g)!;
    for (const u of urls) expect(u).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    const own = urls.find((u) => u.includes('<loc>https://wled-faq.github.io/de/Was_ist_neu_in_WLED_17.html</loc>'))!;
    expect(own).toContain(`<lastmod>${dates['de/wled-17']!.date}</lastmod>`);
  });

  it('keeps the date of unchanged content, dates the rest and drops removed entries', () => {
    const old = { a: { date: '2026-12-10', hash: '1' }, b: { date: '2026-12-10', hash: '2' }, gone: { date: '2026-12-10', hash: '3' } };
    expect(nextDates(old, { a: '1', b: 'changed', c: 'new' }, '2027-01-02')).toEqual({
      a: old.a,
      b: { date: '2027-01-02', hash: 'changed' },
      c: { date: '2027-01-02', hash: 'new' },
    });
    expect(localDate(new Date(2027, 0, 2, 0, 30))).toBe('2027-01-02');
  });

  it('dates overview and category pages with their newest content', async () => {
    const xml = await sitemap().text();
    const of = (path: string) => new RegExp(`<loc>https://wled-faq.github.io${path}</loc>\\s*<lastmod>([^<]+)`).exec(xml)?.[1];
    const de = Object.entries(dates).filter(([k]) => k.startsWith('de/'));
    expect(of('/de/index.html')).toBe(
      de
        .map(([, v]) => v.date)
        .sort()
        .at(-1),
    );
    const software = categoryUrl('de', 'software');
    expect(of(software)! >= dates['de/wled-17']!.date).toBe(true);
  });

  it('has a 1200×630 picture for link previews', () => {
    const png = readFileSync(join(import.meta.dirname, '..', '..', 'public', 'og.png'));
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    const meta = pageMeta(pageData({ kind: 'overview', lang: 'de' }));
    expect(meta).toContainEqual({ property: 'og:image', content: 'https://wled-faq.github.io/og.png' });
  });
});

describe('guards from the independent review', () => {
  it('deploy checks the content approval everywhere except the review preview in wled-develop (hard rule 2)', async () => {
    const { readFileSync } = await import('node:fs');
    const wf = readFileSync('.github/workflows/deploy.yml', 'utf8');
    const steps = wf.split(/\n\s+- /).filter((s) => s.includes('npm run check:approved'));
    expect(steps).toHaveLength(1);
    expect(steps[0]).toMatch(/^if: github\.repository_owner != 'wled-develop'\n\s+run: npm run check:approved/);
  });

  it('legal texts: shared imprint and privacy policy with the FAQ domain, English for ru/ua (T-05)', async () => {
    const { imprint, pick, privacyHtml } = await import('../../src/shared');
    const { site } = await import('../../src/app/site');
    // wording is pinned by hash in the template (tests/unit/legal.test.ts there)
    expect(imprint.de).toContain('§ 5 DDG');
    expect(pick(imprint, 'ru')).toBe(imprint.en);
    expect(privacyHtml(site, 'de')).toContain('Diese Seite (wled-faq.github.io)');
    expect(privacyHtml(site, 'de')).not.toContain('Web Serial');
    // the legacy ru/ua text had no counter sentence (rechtstexte-pruefung.md finding 8)
    expect(privacyHtml(site, 'ru')).toContain('Visitor counter');
    expect(privacyHtml(site, 'ua')).toBe(privacyHtml(site, 'en'));
  });

  it('category order is fixed: tabN URLs depend on it (T-08)', () => {
    expect(CATEGORIES).toEqual([
      'first-steps',
      'controller',
      'led-strips',
      'wiring',
      'software',
      'settings-2d',
      'presets-playlists',
      'sync',
      'sound-reactive',
      'known-issues',
    ]);
  });

  it('internal links point to existing questions; untranslated targets are marked with hreflang (C-11)', () => {
    for (const lang of LANGS)
      for (const q of faq.questions[lang])
        for (const m of q.html.matchAll(/<a href="(\/(de|en|ru|ua)\/[^"]+\.html)"([^>]*)>/g)) {
          expect(paths.has(m[1]!), `${lang}/${q.id} → ${m[1]}`).toBe(true);
          if (m[2] !== lang) expect(m[3], `${lang}/${q.id} → ${m[1]}`).toContain('hreflang=');
        }
    expect(faq.questions.de.find((q) => q.id === 'preset')!.html).toContain('href="/de/Wie_lasse_ich_Presets_zeitgesteuert_laufen.html"');
  });

  it('picture files match their checksum in data/pictures.json (M-06)', async () => {
    const { readFileSync } = await import('node:fs');
    const { createHash } = await import('node:crypto');
    for (const [name, meta] of Object.entries(pictures as Record<string, { sha256: string }>))
      expect(
        createHash('sha256')
          .update(readFileSync(`public/pictures/${name}.webp`))
          .digest('hex')
          .slice(0, 16),
        name,
      ).toBe(meta.sha256);
  });

  it('no unused pictures are published (T-10)', async () => {
    const { readdirSync } = await import('node:fs');
    const used = new Set(
      LANGS.flatMap((l) => faq.questions[l].flatMap((q) => [...q.html.matchAll(/\/pictures\/(pic\d+)\.webp/g)].map((m) => m[1]!))),
    );
    const files = readdirSync('public/pictures').map((f) => f.replace(/\.webp$/, ''));
    expect(files.filter((f) => !used.has(f))).toEqual([]);
  });

  it('German and English questions have a hand-written description of 70–160 characters (S-02)', () => {
    for (const lang of ['de', 'en'] as const)
      for (const q of faq.questions[lang]) {
        expect(q.description.length, `${lang}/${q.id}`).toBeGreaterThanOrEqual(70);
        expect(q.description.length, `${lang}/${q.id}`).toBeLessThanOrEqual(160);
      }
  });

  it('overview and category pages have a hand-written description of 70–160 characters in every language (N-13)', () => {
    for (const lang of LANGS) {
      const pages = [pageData({ kind: 'overview', lang })];
      for (const c of CATEGORIES)
        if (faq.questions[lang].some((q) => q.category === c)) pages.push(pageData({ kind: 'category', lang, category: c }));
      for (const p of pages) {
        expect(p.description.length, `${lang} ${p.path}`).toBeGreaterThanOrEqual(70);
        expect(p.description.length, `${lang} ${p.path}`).toBeLessThanOrEqual(160);
      }
      expect(faq.meta[lang].description, lang).toBeTruthy();
    }
  });

  it('a slug may not hide a mapped stale URL (N-15)', () => {
    const copy = structuredClone(faq);
    copy.questions.de[0]!.slug = 'tab10faq1';
    expect(() => validate(copy)).toThrow(/stale-redirects/);
  });

  it('page titles stay short enough for search results (S-01)', () => {
    for (const lang of ['de', 'en'] as const)
      for (const q of faq.questions[lang]) {
        const r = resolvePage(faq, lang, `${q.slug}.html`);
        if (r.kind !== 'question') throw new Error(q.id);
        expect(pageData(r).title.length, `${lang}/${q.id}`).toBeLessThanOrEqual(75);
      }
  });
});
