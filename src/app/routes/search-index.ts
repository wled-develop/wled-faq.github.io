import { data, type LoaderFunctionArgs } from 'react-router';
import { FALLBACK } from '../../core/content';
import { isLang, questionUrl } from '../../core/paths';
import keywords from '../../../data/search-keywords.json' with { type: 'json' };
import { faq } from '../lib/faq.server';
import type { SearchDoc } from '../lib/search';

/**
 * /search/<lang>.json: search documents of one language (resource route, written at build time).
 * Questions not yet translated are included in the fallback language (marked with "l"), so they can
 * be found from every language (U-01).
 */
export function loader({ params }: LoaderFunctionArgs) {
  const lang = params.file?.replace(/\.json$/, '');
  if (!isLang(lang)) throw data(null, { status: 404 });
  const f = faq();
  const own = new Set(f.questions[lang].map((q) => q.id));
  const fb = FALLBACK[lang];
  const docs: SearchDoc[] = [
    ...f.questions[lang].map((q) => ({ q, l: undefined as string | undefined })),
    ...f.questions[fb].filter((q) => !own.has(q.id)).map((q) => ({ q, l: fb as string })),
  ].map(({ q, l }) => ({
    id: q.id,
    t: q.title,
    u: questionUrl(q.lang, q.slug),
    c: f.meta[q.lang].categories[q.category] ?? '',
    x: q.text,
    ...words(lang, q.id, q.keywords),
    ...(l ? { l } : {}),
  }));
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

const EXTRA = keywords as unknown as Partial<Record<string, Record<string, string[]>>>;

/** Search words from the front matter plus per-language words, also for fallback questions (N-10). */
function words(lang: string, id: string, own: string[] | undefined): { k?: string } {
  const k = [...(own ?? []), ...(EXTRA[lang]?.[id] ?? [])];
  return k.length ? { k: k.join(' ') } : {};
}
