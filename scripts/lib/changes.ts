import { createHash } from 'node:crypto';
import { JSDOM } from 'jsdom';
import pictures from '../../data/pictures.json' with { type: 'json' };
import searchKeywords from '../../data/search-keywords.json' with { type: 'json' };
import type { LangMeta, Question } from '../../src/core/content';
import { summarize } from '../../src/core/markdown';
import { answerFacts, type AnswerFacts } from './answerFacts';

/** One documented deviation from the published legacy answer (hard rule 2). */
export interface ChangeEntry {
  reason: string;
  status: 'vorgeschlagen' | 'freigegeben';
  kind: 'inhaltlich' | 'sprachlich' | 'technisch' | 'neu';
  /** hash of the documented wording: fingerprint() for questions, metaFingerprint() for <lang>/_meta */
  hash: string;
  /** hash the owner approved (npm run approve-changes); "freigegeben" only counts while it equals hash (M-07) */
  approvedHash?: string;
}

export interface LegacyEntry extends AnswerFacts {
  question: string;
}

/** Key of the entry that pins the category names, subtitle and page descriptions of one language. */
export const META_KEY = '_meta';

export type FingerprintInput = Pick<Question, 'title' | 'html' | 'description' | 'checked' | 'keywords'>;

const sha = (v: unknown) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16);

/**
 * Fingerprint of everything a reader or a search engine gets from a question (review 2, N-02):
 * title, text, links and pictures (markup independent), plus description, the "checked with" mark,
 * search words, alt texts and picture notes.
 */
export function fingerprint(q: FingerprintInput): string {
  const f = answerFacts(q.html);
  const alts = [...q.html.matchAll(/<img [^>]*?alt="([^"]*)"/g)].map((m) => m[1]);
  const notes = [...q.html.matchAll(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/g)].map((m) => m[1]);
  const tables = tableCells(q.html);
  return sha({
    ...(tables.length ? { tables } : {}),
    title: q.title,
    text: f.text,
    links: f.links,
    images: f.images,
    // content of the picture files: a replaced picture changes the hash (M-06)
    pictures: f.images.map((p) => (pictures as Record<string, { sha256?: string }>)[p]?.sha256 ?? null),
    description: q.description,
    checked: q.checked ?? null,
    keywords: q.keywords ?? [],
    alts,
    notes,
  });
}

/**
 * Cell texts per table row: the plain text alone would not notice a value moving to the neighbouring
 * column (review 3, M-01). Only answers with a table get this field, so other hashes stay the same.
 */
function tableCells(html: string): string[][][] {
  if (!html.includes('<table')) return [];
  const doc = new JSDOM(`<body>${html}</body>`).window.document;
  return [...doc.querySelectorAll('table')].map((t) =>
    [...t.querySelectorAll('tr')].map((tr) =>
      [...tr.querySelectorAll('th, td')].map((c) => (c.textContent ?? '').replace(/\s+/g, ' ').trim()),
    ),
  );
}

/**
 * Fingerprint of content/<lang>/_meta.json (site title, subtitle, category names, descriptions) and
 * of the extra search words of the language in data/search-keywords.json (M-06).
 */
export function metaFingerprint(meta: LangMeta, searchWords: Record<string, string[]> = {}): string {
  return Object.keys(searchWords).length ? sha({ meta, searchWords }) : sha(meta);
}

/**
 * Same as the legacy page: same title, text, links and pictures, and none of the additions the legacy
 * page did not have (hand-written description, search words, "checked with" mark, picture notes).
 * Anything else needs an entry, so its wording is pinned by the hash (N-02).
 */
export function sameAsLegacy(q: FingerprintInput & Pick<Question, 'text'>, old: LegacyEntry): boolean {
  const f = answerFacts(q.html);
  return (
    q.title === old.question &&
    f.text === old.text &&
    JSON.stringify(f.images) === JSON.stringify(old.images) &&
    JSON.stringify(f.links) === JSON.stringify(old.links) &&
    !q.checked &&
    !q.keywords?.length &&
    !q.html.includes('<figcaption') &&
    q.description === summarize(q.text)
  );
}

/** Extra search words of one language (data/search-keywords.json), pinned with its _meta entry. */
export function searchWordsOf(lang: string): Record<string, string[]> {
  return (searchKeywords as unknown as Partial<Record<string, Record<string, string[]>>>)[lang] ?? {};
}

/** Approved means: status "freigegeben" and approved with exactly the current hash (M-07). */
export const isApproved = (e: ChangeEntry) => e.status === 'freigegeben' && e.approvedHash === e.hash;
