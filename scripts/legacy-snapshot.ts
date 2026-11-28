/**
 * Snapshot of the published legacy FAQ (branch gh-pages): text, links and images of every answer,
 * plus the list of every published HTML path. Ground truth for the parity test (hard rule 2) and
 * the URL test (hard rule 1). Text only, no binaries.
 *
 *   npm run legacy-snapshot
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { answerFacts, type AnswerFacts } from './lib/answerFacts';
import { ghPagesFile, ghPagesFiles, LANGS, readFaqset } from './lib/legacy';

const root = join(import.meta.dirname, '..');

interface SnapshotEntry extends AnswerFacts {
  question: string;
  section: number;
}

const snapshot: Record<string, Record<string, SnapshotEntry>> = {};
const notes: string[] = [];
for (const lang of LANGS) {
  snapshot[lang] = {};
  for (const q of readFaqset(lang).questions) {
    const html = ghPagesFile(`${lang}/${q.slug}.html`);
    const doc = new JSDOM(html).window.document;
    const item = doc.querySelector('li[itemprop="mainEntity"]');
    const answer = item?.querySelector('[itemprop="acceptedAnswer"] [itemprop="text"]');
    if (!item || !answer) throw new Error(`${lang}/${q.slug}.html: Antwort nicht gefunden`);
    const question = item.querySelector('span[itemprop="text"]')?.textContent?.trim() ?? '';
    if (question !== q.question.trim()) notes.push(`${lang}/${q.slug}: Frage auf der Seite weicht von faqset ab`);
    snapshot[lang]![q.slug] = { question, section: q.section, ...answerFacts(answer.innerHTML) };
  }
}

const published = ghPagesFiles().filter((p) => p.endsWith('.html') && !p.startsWith('google'));
writeFileSync(join(root, 'data', 'legacy-snapshot.json'), JSON.stringify(snapshot, null, 1) + '\n');
writeFileSync(join(root, 'data', 'legacy-urls.json'), JSON.stringify(published.sort(), null, 1) + '\n');
console.log(
  `${Object.values(snapshot).reduce((n, l) => n + Object.keys(l).length, 0)} Antworten, ${published.length} veröffentlichte HTML-Seiten`,
);
if (notes.length) console.log(notes.join('\n'));
