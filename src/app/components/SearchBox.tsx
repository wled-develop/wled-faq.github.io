import MiniSearch, { type SearchResult } from 'minisearch';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import { HTML_LANG, withBase, type FaqLang } from '../../core/constants';
import type { SearchDoc } from '../lib/search';

interface Hit {
  id: string;
  t: string;
  u: string;
  c: string;
  l?: string;
  snippet: string;
}

const MAX_HITS = 8;
const LANG_LABEL: Record<string, string> = { de: 'Deutsch', en: 'English' };

/** Text around the first matched term, so the reader sees why a question matched. */
function snippet(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  const pos = terms.map((w) => lower.indexOf(w.toLowerCase())).filter((p) => p >= 0);
  const at = pos.length ? Math.min(...pos) : 0;
  const start = Math.max(0, at - 60);
  const s = text.slice(start, start + 180);
  const cut = start > 0 && s.indexOf(' ') > 0 ? s.indexOf(' ') + 1 : 0;
  return (start > 0 ? '… ' : '') + s.slice(cut) + (start + 180 < text.length ? ' …' : '');
}

/**
 * Full-text search over questions and answers (FAQ-02, U-01). The index of the page language is
 * loaded on first use (/search/<lang>.json, built from the Markdown at build time). All words must
 * match; if nothing is found, any word is enough. Enter opens the first hit, arrow keys move.
 */
export function SearchBox({ lang }: { lang: FaqLang }) {
  const { t } = useTranslation();
  const id = useId();
  const navigate = useNavigate();
  const index = useRef<{ ms: MiniSearch<SearchDoc>; docs: Map<string, SearchDoc> } | null>(null);
  const loading = useRef<Promise<void> | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [total, setTotal] = useState(0);
  const [busy, setBusy] = useState(false);

  const load = () => {
    loading.current ??= (async () => {
      setBusy(true);
      const docs = (await (await fetch(withBase(`/search/${lang}.json`))).json()) as SearchDoc[];
      const ms = new MiniSearch<SearchDoc>({
        fields: ['t', 'k', 'c', 'x'],
        storeFields: ['t', 'u', 'c'],
        searchOptions: { boost: { t: 3, k: 2.5, c: 1.5 }, prefix: true, fuzzy: 0.2 },
      });
      ms.addAll(docs);
      index.current = { ms, docs: new Map(docs.map((d) => [d.id, d])) };
      setBusy(false);
    })();
    return loading.current;
  };

  const run = async (q: string) => {
    setQuery(q);
    if (q.trim().length < 2) return setHits(null);
    await load();
    const { ms, docs } = index.current!;
    // "gpio 2" means the pin GPIO2, not "GPIO" and "2D" (N-10)
    const term = q.replace(/\bgpio\s+(\d+)/gi, 'GPIO$1');
    let res: SearchResult[] = ms.search(term, { combineWith: 'AND' });
    if (!res.length) res = ms.search(term, { combineWith: 'OR' });
    setTotal(res.length);
    setHits(
      res.slice(0, MAX_HITS).map((r) => {
        const d = docs.get(String(r.id))!;
        return { id: d.id, t: d.t, u: d.u, c: d.c, ...(d.l ? { l: d.l } : {}), snippet: snippet(d.x, r.terms) };
      }),
    );
  };

  const focusHit = (i: number) => list.current?.querySelectorAll<HTMLAnchorElement>('a')[i]?.focus();
  const onInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') void run('');
    else if (e.key === 'Enter' && hits?.[0]) {
      e.preventDefault();
      void navigate(hits[0].u);
      void run('');
    } else if (e.key === 'ArrowDown' && hits?.length) {
      e.preventDefault();
      focusHit(0);
    }
  };
  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const links = [...(list.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [])];
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusHit(Math.min(i + 1, links.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (i <= 0) document.getElementById(`${id}-q`)?.focus();
      else focusHit(i - 1);
    } else if (e.key === 'Escape') {
      document.getElementById(`${id}-q`)?.focus();
      void run('');
    }
  };

  const status = busy
    ? t('app.searchLoading')
    : hits
      ? hits.length
        ? total > hits.length
          ? t('app.searchMore', { shown: hits.length, count: total })
          : t('app.searchResults', { count: hits.length })
        : t('app.searchNone')
      : '';

  return (
    <form role="search" className="faq-search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={`${id}-q`} className="form-label fw-semibold faq-search-label">
        {t('app.searchLabel')}
      </label>
      <input
        id={`${id}-q`}
        type="search"
        className="form-control form-control-lg"
        placeholder={t('app.searchPlaceholder')}
        value={query}
        autoComplete="off"
        enterKeyHint="search"
        aria-describedby={`${id}-status`}
        aria-controls={hits ? `${id}-results` : undefined}
        onFocus={() => void load()}
        onChange={(e) => void run(e.target.value)}
        onKeyDown={onInputKey}
      />
      <div id={`${id}-status`} className={hits?.length ? 'small text-body-secondary mt-1' : 'visually-hidden'} aria-live="polite">
        {status}
      </div>
      {hits && (
        <div id={`${id}-results`} className="faq-search-results card mt-2">
          {hits.length ? (
            <ul className="list-unstyled mb-0" ref={list} onKeyDown={onListKey}>
              {hits.map((h) => (
                <li key={h.u}>
                  <Link
                    to={h.u}
                    className="d-block p-3 text-decoration-none"
                    onClick={() => void run('')}
                    {...(h.l ? { hrefLang: HTML_LANG[h.l as FaqLang], lang: HTML_LANG[h.l as FaqLang] } : {})}
                  >
                    <span className="d-block fw-semibold text-body">{h.t}</span>
                    <span className="d-block small text-body-secondary">
                      {h.c}
                      {h.l && ` · ${LANG_LABEL[h.l] ?? h.l}`}
                    </span>
                    <span className="d-block small text-body-secondary">{h.snippet}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-3 mb-0">{t('app.searchNone')}</p>
          )}
        </div>
      )}
    </form>
  );
}
