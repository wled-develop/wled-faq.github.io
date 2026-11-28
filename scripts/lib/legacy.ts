/**
 * Reader for the legacy FAQ (reference clone Wled-Faq, read only). Mirrors build.py of the old
 * site exactly, so slugs and answers match what was published.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const LANGS = ['de', 'en', 'ru', 'ua'] as const;
export type LegacyLang = (typeof LANGS)[number];

export const LEGACY_REPO = resolve(process.env.WLED_FAQ_LEGACY ?? join(import.meta.dirname, '..', '..', '..', '..', 'Wled-Faq'));

export interface LegacyQuestion {
  section: number;
  /** position inside its section, 1-based (used for tabNfaqM slugs) */
  index: number;
  question: string;
  /** file name without .html, sanitised like build.py */
  slug: string;
  /** answer lines as written (build.py joins them with <br>) */
  lines: string[];
}

export interface LegacyFaqset {
  title: string;
  subtitle: string;
  sections: string[];
  questions: LegacyQuestion[];
}

/** Same parsing rules as build.py (prefix lengths, slug sanitising, empty lines ignored). */
export function parseFaqset(text: string): LegacyFaqset {
  const out: LegacyFaqset = { title: '', subtitle: '', sections: [], questions: [] };
  let lastSection = -1;
  let index = 0;
  for (const line of text.split('\n').map((l) => l.replace(/\r$/, ''))) {
    if (line.startsWith('####T####')) out.title = line.slice(9);
    else if (line.startsWith('####U####')) out.subtitle = line.slice(9);
    else if (line.startsWith('###')) out.sections.push(line.slice(8));
    else if (line.startsWith('##')) {
      const section = Number.parseInt(line.slice(2, 4), 10);
      index = section === lastSection ? index + 1 : 1;
      lastSection = section;
      const rest = line.slice(6).split('##');
      const raw = rest.length > 1 ? rest[1]! : `tab${section}faq${index}`;
      out.questions.push({ section, index, question: rest[0]!, slug: raw.replace(/[^0-9a-zA-Z_]+/g, ''), lines: [] });
    } else if (out.questions.length && line.length) out.questions.at(-1)!.lines.push(line);
  }
  return out;
}

export function readFaqset(lang: LegacyLang): LegacyFaqset {
  return parseFaqset(readFileSync(join(LEGACY_REPO, `faqset_${lang}.txt`), 'utf8'));
}

/** File from the published site (branch gh-pages of the reference clone). */
export function ghPagesFile(path: string): string {
  return execFileSync('git', ['-C', LEGACY_REPO, 'show', `origin/gh-pages:${path}`], { encoding: 'utf8', maxBuffer: 32 << 20 });
}

export function ghPagesFiles(): string[] {
  return execFileSync('git', ['-C', LEGACY_REPO, 'ls-tree', '-r', '--name-only', 'origin/gh-pages'], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean);
}
