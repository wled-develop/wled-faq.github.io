/** Build-time data for the pages (never in the browser bundle: *.server.ts). */
import { categoriesOf, FALLBACK, LANGS, loadFaq, type CategoryId, type Faq, type FaqLang, type Question } from '../../core/content';
import { alternates, categoryUrl, overviewUrl, questionUrl, resolvePage, type Resolved } from '../../core/paths';
import type { NavCategory, PageData, QuestionLink } from './view';

let cache: Faq | undefined;
export function faq(): Faq {
  return (cache ??= loadFaq());
}

export { resolvePage, type Resolved };

const link = (q: Question, withDescription = false): QuestionLink => ({
  id: q.id,
  title: q.title,
  url: questionUrl(q.lang, q.slug),
  ...(withDescription ? { description: q.description } : {}),
});

function nav(f: Faq, lang: FaqLang): NavCategory[] {
  return categoriesOf(f, lang).map((c) => ({
    id: c,
    name: f.meta[lang].categories[c]!,
    url: categoryUrl(lang, c),
    count: f.questions[lang].filter((q) => q.category === c).length,
  }));
}

function untranslated(f: Faq, lang: FaqLang, category?: CategoryId): QuestionLink[] {
  const have = new Set(f.questions[lang].map((q) => q.id));
  const fb = FALLBACK[lang];
  return f.questions[fb]
    .filter((q) => !have.has(q.id) && (!category || q.category === category))
    .map((q) => ({ ...link(q), lang: fb, category: f.meta[lang].categories[q.category] ?? f.meta[fb].categories[q.category]! }));
}

/** suffix " – WLED FAQ" only while the title stays short enough for search results (S-01) */
function pageTitle(main: string, site: string): string {
  const full = `${main} – ${site}`;
  return full.length <= 60 ? full : main;
}

function switchTargets(f: Faq, alt: Partial<Record<FaqLang, string>>, category?: CategoryId): Record<FaqLang, string> {
  return Object.fromEntries(
    LANGS.map((l) => [l, alt[l] ?? (category && categoriesOf(f, l).includes(category) ? categoryUrl(l, category) : overviewUrl(l))]),
  ) as Record<FaqLang, string>;
}

const languageAlternates = (make: (l: FaqLang) => string | undefined) =>
  Object.fromEntries(LANGS.map((l) => [l, make(l)]).filter(([, u]) => u)) as Partial<Record<FaqLang, string>>;

export function pageData(r: Exclude<Resolved, { kind: 'redirect' } | { kind: 'missing' }>): PageData {
  const f = faq();
  const { lang } = r;
  const meta = f.meta[lang];
  const categories = nav(f, lang);
  const base = { lang, siteTitle: meta.title, subtitle: meta.subtitle, credit: meta.credit, categories };
  if (r.kind === 'overview') {
    return {
      ...base,
      path: overviewUrl(lang),
      alternates: languageAlternates(overviewUrl),
      switchTo: switchTargets(f, languageAlternates(overviewUrl)),
      title: `${meta.title} – ${meta.subtitle}`,
      description: meta.description ?? `${meta.subtitle}: ${categories.map((c) => c.name).join(', ')}.`,
      view: {
        kind: 'overview',
        sections: categories.map((c) => ({
          category: c,
          questions: f.questions[lang].filter((q) => q.category === c.id).map((q) => link(q)),
        })),
        untranslated: untranslated(f, lang),
      },
    };
  }
  if (r.kind === 'category') {
    const category = categories.find((c) => c.id === r.category)!;
    const questions = f.questions[lang].filter((q) => q.category === r.category);
    return {
      ...base,
      path: category.url,
      alternates: languageAlternates((l) => (categoriesOf(f, l).includes(r.category) ? categoryUrl(l, r.category) : undefined)),
      switchTo: switchTargets(
        f,
        languageAlternates((l) => (categoriesOf(f, l).includes(r.category) ? categoryUrl(l, r.category) : undefined)),
        r.category,
      ),
      title: pageTitle(category.name, meta.title),
      description:
        meta.descriptions?.[r.category] ??
        questions
          .slice(0, 3)
          .map((q) => q.title)
          .join(' · ')
          .slice(0, 157),
      view: { kind: 'category', category, questions: questions.map((q) => link(q, true)), untranslated: untranslated(f, lang, r.category) },
    };
  }
  const list = f.questions[lang];
  const i = list.findIndex((q) => q.id === r.id);
  const q = list[i]!;
  const category = categories.find((c) => c.id === q.category)!;
  const siblings = list.filter((x) => x.category === q.category && x.id !== q.id);
  return {
    ...base,
    path: questionUrl(lang, q.slug),
    alternates: alternates(f, q.id),
    switchTo: switchTargets(f, alternates(f, q.id), q.category),
    title: pageTitle(q.title, meta.title),
    description: q.description,
    view: {
      kind: 'question',
      id: q.id,
      title: q.title,
      html: q.html,
      text: q.text,
      ...(q.checked ? { checked: q.checked } : {}),
      category,
      related: siblings.slice(0, 5).map((x) => link(x)),
      relatedMore: siblings.length > 5,
      ...(i > 0 ? { prev: link(list[i - 1]!) } : {}),
      ...(i < list.length - 1 ? { next: link(list[i + 1]!) } : {}),
    },
  };
}
