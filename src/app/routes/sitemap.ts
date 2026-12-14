import dates from '../../../data/content-dates.json';
import { categoriesOf, LANGS, type FaqLang } from '../../core/content';
import { alternates, categoryUrl, HTML_LANG, overviewUrl, SITE_URL } from '../../core/paths';
import { faq } from '../lib/faq.server';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const DATES = dates as Record<string, { date: string }>;
const dateOf = (key: string): string | undefined => DATES[key]?.date;
/** Newest of the dates; an overview or category page changes with its answers and texts. */
const newest = (keys: string[]) =>
  keys
    .flatMap((k) => dateOf(k) ?? [])
    .sort()
    .at(-1);

/**
 * sitemap.xml with language alternates (hreflang "uk" for Ukrainian, x-default English) and the date
 * of the last content change (data/content-dates.json, not the build date).
 */
export function loader() {
  const f = faq();
  const entries: { url: string; lastmod: string | undefined; alt: Partial<Record<FaqLang, string>> }[] = [];
  const overviewAlt = Object.fromEntries(LANGS.map((l) => [l, overviewUrl(l)]));
  for (const lang of LANGS) {
    const meta = `${lang}/_meta`;
    const keys = f.questions[lang].map((q) => `${lang}/${q.id}`);
    entries.push({
      url: overviewUrl(lang),
      lastmod: newest([meta, ...categoriesOf(f, lang).map((c) => `${lang}/_list/${c}`), ...keys]),
      alt: overviewAlt,
    });
    for (const c of categoriesOf(f, lang))
      entries.push({
        url: categoryUrl(lang, c),
        lastmod: newest([meta, `${lang}/_list/${c}`, ...f.questions[lang].filter((q) => q.category === c).map((q) => `${lang}/${q.id}`)]),
        alt: Object.fromEntries(LANGS.filter((l) => categoriesOf(f, l).includes(c)).map((l) => [l, categoryUrl(l, c)])),
      });
    for (const q of f.questions[lang])
      entries.push({ url: alternates(f, q.id)[lang]!, lastmod: dateOf(`${lang}/${q.id}`), alt: alternates(f, q.id) });
  }
  const body = entries
    .map((e) => {
      const links = (Object.entries(e.alt) as [FaqLang, string][])
        .map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${esc(SITE_URL + u)}"/>`)
        .concat(e.alt.en ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(SITE_URL + e.alt.en)}"/>`] : []);
      return `  <url>\n    <loc>${esc(SITE_URL + e.url)}</loc>\n${e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : ''}${links.join('\n')}\n  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
