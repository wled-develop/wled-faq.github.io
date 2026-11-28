/**
 * URL scheme of the FAQ (FAQ-01, hard rule 1). All published URLs of the legacy site stay valid:
 *   /<lang>/index.html          overview (all categories)
 *   /<lang>/tab<N>.html         category N (N = position in CATEGORIES, 1-based)
 *   /<lang>/<slug>.html         question
 *   /<lang>/<legacy>.html       former slug of a question → redirect page
 *   /de|en/tab<X>faq<Y>.html    pages of an earlier version still on gh-pages → redirect page
 *   /en.html /ru.html /ua.html  old language entry pages → redirect page
 * Build time only (reads content/ through loadFaq).
 */
import staleRedirects from '../../data/stale-redirects.json' with { type: 'json' };
import { CATEGORIES, categoriesOf, LANGS, loadFaq, type Faq, type FaqLang } from './content';
import { categoryUrl, isLang, overviewUrl, questionUrl, ROOT_ALIASES, type CategoryId } from './constants';

export { categoryUrl, HTML_LANG, isLang, overviewUrl, questionUrl, ROOT_ALIASES, SITE_URL } from './constants';

export type Resolved =
  | { kind: 'overview'; lang: FaqLang }
  | { kind: 'category'; lang: FaqLang; category: CategoryId }
  | { kind: 'question'; lang: FaqLang; id: string }
  | { kind: 'redirect'; to: string }
  | { kind: 'missing' };

const STALE = staleRedirects as Record<string, { target: string }>;

export function resolvePage(faq: Faq, lang: string | undefined, page: string | undefined): Resolved {
  if (!isLang(lang) || !page) return { kind: 'missing' };
  if (page === 'index.html') return { kind: 'overview', lang };
  const tab = /^tab(\d+)\.html$/.exec(page);
  if (tab) {
    const c = CATEGORIES[Number(tab[1]) - 1];
    return c && categoriesOf(faq, lang).includes(c) ? { kind: 'category', lang, category: c } : { kind: 'missing' };
  }
  const slug = page.replace(/\.html$/, '');
  const qs = faq.questions[lang];
  const q = qs.find((x) => x.slug === slug);
  if (q) return { kind: 'question', lang, id: q.id };
  const alias = qs.find((x) => x.legacy?.includes(slug));
  if (alias) return { kind: 'redirect', to: questionUrl(lang, alias.slug) };
  const stale = STALE[`${lang}/${page}`];
  if (stale) return { kind: 'redirect', to: `/${stale.target}` };
  return { kind: 'missing' };
}

/** Every path to prerender; also the source for the URL-preservation test. */
export function prerenderPaths(faq: Faq = loadFaq()): string[] {
  const paths = new Set<string>(['/', '/404.html', '/sitemap.xml', '/robots.txt']);
  for (const a of ROOT_ALIASES) paths.add(`/${a}.html`);
  for (const lang of LANGS) {
    paths.add(overviewUrl(lang));
    paths.add(`/search/${lang}.json`);
    for (const c of categoriesOf(faq, lang)) paths.add(categoryUrl(lang, c));
    for (const q of faq.questions[lang]) {
      paths.add(questionUrl(lang, q.slug));
      for (const l of q.legacy ?? []) paths.add(questionUrl(lang, l));
    }
  }
  for (const key of Object.keys(STALE)) paths.add(`/${key}`);
  return [...paths];
}

/** Same question in the other languages (for hreflang and the language switch). */
export function alternates(faq: Faq, id: string): Partial<Record<FaqLang, string>> {
  const out: Partial<Record<FaqLang, string>> = {};
  for (const lang of LANGS) {
    const q = faq.questions[lang].find((x) => x.id === id);
    if (q) out[lang] = questionUrl(lang, q.slug);
  }
  return out;
}
