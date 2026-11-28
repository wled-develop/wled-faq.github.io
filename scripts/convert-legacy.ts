/**
 * One-time conversion of the legacy faqset_<lang>.txt into Markdown (FAQ-04): one file per question
 * and language, content/<lang>/<id>.md. Question ids across languages come from the reviewed map
 * data/legacy-id-map.json (no guessing). After conversion the Markdown files are the source; the
 * parity test compares them with the published legacy pages (hard rule 2).
 *
 *   npm run convert-legacy -- [--force]
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import idMap from '../data/legacy-id-map.json' with { type: 'json' };
import { formatFrontmatter, type Frontmatter } from '../src/core/frontmatter';
import { LANGS, readFaqset, type LegacyQuestion } from './lib/legacy';

const root = join(import.meta.dirname, '..');
const { values } = parseArgs({ options: { force: { type: 'boolean', default: false } } });
if (existsSync(join(root, 'content', 'de')) && !values.force) {
  console.error('content/ existiert bereits; die Markdown-Dateien sind jetzt die Quelle. Nur mit --force neu erzeugen.');
  process.exit(1);
}

/** Escape Markdown syntax in plain text, leaving inline HTML (links, tables) untouched. */
export function escapeText(s: string): string {
  return s
    .split(/(<[^>]+>)/)
    .map((part, i) => (i % 2 ? part : part.replace(/([\\`*_[\]])/g, '\\$1')))
    .join('');
}

const PIC = /^\[pic(\d+)\]\s*(.*)$/;
const NUMBERED = /^(\d+)[.)] (.*)$/;
const BULLET = /^[-•] (.*)$/;

/** Legacy answer lines (joined with <br> on the old site) → Markdown blocks. */
export function linesToMarkdown(lines: string[]): string {
  const blocks: string[] = [];
  let inList: 'ol' | 'ul' | null = null;
  for (const raw of lines) {
    const line = raw.trimEnd();
    const pic = PIC.exec(line.trim());
    if (pic) {
      const img = `![](pic${pic[1]})${pic[2] ? escapeText(pic[2]) : ''}`;
      // an image right after a list item belongs to that item (indented continuation)
      if (inList) blocks[blocks.length - 1] += `\n\n   ${img}`;
      else blocks.push(img);
      continue;
    }
    const num = NUMBERED.exec(line);
    const bul = BULLET.exec(line);
    if (num) {
      const item = `${num[1]}. ${escapeText(num[2]!)}`;
      if (inList === 'ol') blocks[blocks.length - 1] += `\n${item}`;
      else blocks.push(item);
      inList = 'ol';
      continue;
    }
    if (bul) {
      const item = `- ${escapeText(bul[1]!)}`;
      if (inList === 'ul') blocks[blocks.length - 1] += `\n${item}`;
      else blocks.push(item);
      inList = 'ul';
      continue;
    }
    inList = null;
    blocks.push(line.trimStart().startsWith('<table') ? line.trim() : escapeText(line.trim()));
  }
  // list items separated by images must stay one list: join with blank-line-free continuation
  return blocks.join('\n\n') + '\n';
}

const sections = idMap.categories;
let written = 0;
for (const lang of LANGS) {
  const set = readFaqset(lang);
  const ids = idMap.languages[lang];
  const bySection = new Map<number, LegacyQuestion[]>();
  for (const q of set.questions) bySection.set(q.section, [...(bySection.get(q.section) ?? []), q]);
  mkdirSync(join(root, 'content', lang), { recursive: true });
  ids.forEach((sectionIds, si) => {
    const qs = bySection.get(si + 1) ?? [];
    if (qs.length !== sectionIds.length)
      throw new Error(`${lang} Kategorie ${si + 1}: ${qs.length} Fragen im Altstand, ${sectionIds.length} in legacy-id-map.json`);
    qs.forEach((q, qi) => {
      const id = sectionIds[qi]!;
      const fm: Frontmatter = {
        id,
        category: sections[si]!,
        order: qi + 1,
        title: q.question.trim(),
        slug: q.slug,
        legacy: [q.slug],
      };
      writeFileSync(join(root, 'content', lang, `${id}.md`), formatFrontmatter(fm) + linesToMarkdown(q.lines));
      written++;
    });
  });
  const names = Object.fromEntries(set.sections.map((s, i) => [sections[i], s.trim()]));
  writeFileSync(
    join(root, 'content', lang, '_meta.json'),
    JSON.stringify({ title: set.title, subtitle: set.subtitle, categories: names }, null, 2) + '\n',
  );
}
console.log(`${written} Markdown-Dateien geschrieben`);
