import { categoriesOf, LANGS, type FaqLang } from '../../core/content';
import { alternates, categoryUrl, HTML_LANG, overviewUrl, SITE_URL } from '../../core/paths';
import { faq } from '../lib/faq.server';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** sitemap.xml with language alternates (hreflang "uk" for Ukrainian, x-default English). */
export function loader() {
  const f = faq();
  const entries: { url: string; alt: Partial<Record<FaqLang, string>> }[] = [];
  const overviewAlt = Object.fromEntries(LANGS.map((l) => [l, overviewUrl(l)]));
  for (const lang of LANGS) {
    entries.push({ url: overviewUrl(lang), alt: overviewAlt });
    for (const c of categoriesOf(f, lang))
      entries.push({
        url: categoryUrl(lang, c),
        alt: Object.fromEntries(LANGS.filter((l) => categoriesOf(f, l).includes(c)).map((l) => [l, categoryUrl(l, c)])),
      });
    for (const q of f.questions[lang]) entries.push({ url: alternates(f, q.id)[lang]!, alt: alternates(f, q.id) });
  }
  const body = entries
    .map((e) => {
      const links = (Object.entries(e.alt) as [FaqLang, string][])
        .map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${esc(SITE_URL + u)}"/>`)
        .concat(e.alt.en ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(SITE_URL + e.alt.en)}"/>`] : []);
      return `  <url>\n    <loc>${esc(SITE_URL + e.url)}</loc>\n${links.join('\n')}\n  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
