/**
 * FAQ content: content/<lang>/<id>.md (one file per question and language) plus
 * content/<lang>/_meta.json (site title, category names). Read at build time only (loaders,
 * prerender, sitemap, search index, tests); the browser never loads all answers at once.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import staleRedirects from '../../data/stale-redirects.json' with { type: 'json' };
import { parseFrontmatter, type Frontmatter } from './frontmatter';
import { plainText, renderMarkdown, summarize, type LinkResolver } from './markdown';
import { HTML_LANG, questionUrl } from './constants';

import { CATEGORIES, LANGS, type CategoryId, type FaqLang } from './constants';

export { CATEGORIES, LANGS, type CategoryId, type FaqLang };

export interface Question extends Frontmatter {
  lang: FaqLang;
  category: CategoryId;
  html: string;
  text: string;
  description: string;
}

export interface LangMeta {
  title: string;
  subtitle: string;
  categories: Partial<Record<CategoryId, string>>;
  /** meta description of the overview page (N-13) */
  description?: string;
  /** meta description of the category pages (S-02) */
  descriptions?: Partial<Record<CategoryId, string>>;
  /** translator credit taken over from the legacy site (owner decision 5) */
  credit?: string;
}

export interface Faq {
  meta: Record<FaqLang, LangMeta>;
  /** questions per language, sorted by category order, then order */
  questions: Record<FaqLang, Question[]>;
}

const STALE = staleRedirects as Record<string, unknown>;

// repo root at build time (the SSR bundle lives elsewhere, so import.meta.dirname would be wrong)
const CONTENT = join(process.cwd(), 'content');

/** Fallback for questions not yet translated: English, for English pages German (FAQ-04). */
export const FALLBACK: Record<FaqLang, FaqLang> = { de: 'en', en: 'de', ru: 'en', ua: 'en' };

export function loadFaq(dir = CONTENT): Faq {
  const meta = {} as Faq['meta'];
  const questions = {} as Faq['questions'];
  // pass 1: front matter of every language, so links between questions can be resolved
  const parsed = {} as Record<FaqLang, { file: string; fm: Frontmatter; body: string }[]>;
  for (const lang of LANGS) {
    meta[lang] = JSON.parse(readFileSync(join(dir, lang, '_meta.json'), 'utf8')) as LangMeta;
    parsed[lang] = readdirSync(join(dir, lang))
      .filter((n) => n.endsWith('.md'))
      .map((name) => {
        const file = `content/${lang}/${name}`;
        const { fm, body } = parseFrontmatter(file, readFileSync(join(dir, lang, name), 'utf8'));
        if (`${fm.id}.md` !== name) throw new Error(`${file}: id "${fm.id}" passt nicht zum Dateinamen`);
        if (!(CATEGORIES as readonly string[]).includes(fm.category)) throw new Error(`${file}: unbekannte Kategorie "${fm.category}"`);
        return { file, fm, body };
      });
  }
  const find = (lang: FaqLang, id: string) => parsed[lang].find((p) => p.fm.id === id)?.fm;
  // pass 2: render; [text](faq:id) points to the question in the same language, else the fallback language
  for (const lang of LANGS) {
    const resolve: LinkResolver = (id) => {
      const own = find(lang, id);
      if (own) return { url: questionUrl(lang, own.slug), title: own.title };
      const fb = FALLBACK[lang];
      const other = find(fb, id);
      return other ? { url: questionUrl(fb, other.slug), title: other.title, hreflang: HTML_LANG[fb] } : undefined;
    };
    const list: Question[] = parsed[lang].map(({ file, fm, body }) => {
      let html: string;
      try {
        html = renderMarkdown(body, lang, resolve);
      } catch (e) {
        throw new Error(`${file}: ${(e as Error).message}`, { cause: e });
      }
      const text = plainText(html);
      return { ...fm, lang, category: fm.category as CategoryId, html, text, description: fm.description ?? summarize(text) };
    });
    list.sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.order - b.order);
    questions[lang] = list;
  }
  validate({ meta, questions });
  return { meta, questions };
}

/** Rules every content change must keep (unique slugs, contiguous order, known categories). */
export function validate(faq: Faq): void {
  const errors: string[] = [];
  for (const lang of LANGS) {
    const seen = new Map<string, string>();
    for (const q of faq.questions[lang]) {
      if (q.slug === 'index' || /^tab\d+$/.test(q.slug)) errors.push(`${lang}/${q.id}: Slug "${q.slug}" ist reserviert`);
      for (const s of [q.slug, ...(q.legacy ?? [])]) {
        // a slug equal to a mapped stale URL would hide that redirect (N-15)
        if (`${lang}/${s}.html` in STALE) errors.push(`${lang}/${q.id}: Slug "${s}" ist eine Weiterleitung in data/stale-redirects.json`);
        const other = seen.get(s);
        if (other && other !== q.id) errors.push(`${lang}: Slug "${s}" doppelt (${other}, ${q.id})`);
        seen.set(s, q.id);
      }
      if (!faq.meta[lang].categories[q.category]) errors.push(`${lang}/${q.id}: Kategorie "${q.category}" hat keinen Namen in _meta.json`);
    }
    for (const c of CATEGORIES) {
      const orders = faq.questions[lang].filter((q) => q.category === c).map((q) => q.order);
      if (orders.some((o, i) => o !== i + 1)) errors.push(`${lang}/${c}: "order" muss 1, 2, 3 … lauten (ist ${orders.join(', ')})`);
    }
  }
  if (errors.length) throw new Error(`Inhalt ungültig:\n  ${errors.join('\n  ')}`);
}

/** Categories that have questions in this language, in display order. */
export function categoriesOf(faq: Faq, lang: FaqLang): CategoryId[] {
  return CATEGORIES.filter((c) => faq.questions[lang].some((q) => q.category === c));
}
