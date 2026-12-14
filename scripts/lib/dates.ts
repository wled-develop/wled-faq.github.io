/**
 * Date of the last content change (data/content-dates.json), for <lastmod> in the sitemap:
 * - "<lang>/<id>": one answer (fingerprint of the wording plus category, order and slug),
 * - "<lang>/_meta": the texts of overview and category pages and the search words,
 * - "<lang>/_list/<category>": which questions a category lists, so that removing or moving one
 *   dates the pages as well.
 * An entry keeps its date as long as its hash is the same. The date is the day of the
 * record-changes run, not of the deploy. The dates start at the earliest on 2026-12-10, when the
 * rebuilt site went live.
 *
 * A change of fingerprint() in ./changes changes every hash: keep the old dates then (replace only
 * the hashes), otherwise all pages look changed.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { categoriesOf, LANGS, type Faq } from '../../src/core/content';
import { fingerprint, META_KEY, metaFingerprint, searchWordsOf } from './changes';

export interface ContentDate {
  date: string;
  hash: string;
}

const short = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16);

export function contentHashes(faq: Faq): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of LANGS) {
    for (const q of faq.questions[lang]) out[`${lang}/${q.id}`] = short([fingerprint(q), q.category, q.order, q.slug]);
    for (const c of categoriesOf(faq, lang))
      out[`${lang}/_list/${c}`] = short(faq.questions[lang].filter((q) => q.category === c).map((q) => q.id));
    out[`${lang}/${META_KEY}`] = metaFingerprint(faq.meta[lang], searchWordsOf(lang));
  }
  return out;
}

/** Keeps the date of unchanged entries, dates new and changed ones, drops removed ones. */
export function nextDates(old: Record<string, ContentDate>, hashes: Record<string, string>, today: string): Record<string, ContentDate> {
  return Object.fromEntries(
    Object.entries(hashes)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, hash]) => [key, old[key]?.hash === hash ? old[key] : { date: today, hash }]),
  );
}

/** Today in local time as YYYY-MM-DD. */
export const localDate = (now = new Date()) => now.toLocaleDateString('sv-SE');

export function updateDates(faq: Faq): number {
  const file = join(import.meta.dirname, '..', '..', 'data', 'content-dates.json');
  const old = JSON.parse(readFileSync(file, 'utf8')) as Record<string, ContentDate>;
  const next = nextDates(old, contentHashes(faq), localDate());
  writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
  return Object.entries(next).filter(([key, entry]) => entry !== old[key]).length;
}
