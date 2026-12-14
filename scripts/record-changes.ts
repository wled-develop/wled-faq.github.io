/**
 * Keeps data/content-changes.json in step with the content (hard rule 2, reviews T-02, N-01, M-04):
 * - entries whose answer equals the legacy again are removed,
 * - every changed or new answer needs an entry; a new question gets one (kind "neu") with the note
 *   as reason,
 * - content/<lang>/_meta.json and the search words of the language are pinned by <lang>/_meta,
 * - whenever an entry is created or its hash changes, --note is required (at least 10 characters):
 *   it is appended to the reason, so the owner sees what changed, and the status falls back to
 *   "vorgeschlagen" (the approval is removed).
 * A changed legacy answer without an entry is an error: add the reason to content-changes.json first.
 * It also dates changed content in data/content-dates.json (<lastmod> of the sitemap).
 *
 *   npm run record-changes -- --note "Runde 3: Preset-Befehl ergänzt"
 *   npm run record-changes -- --note "…" --only de/mapping,en/mapping   (renew/create only these keys)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { LANGS, loadFaq } from '../src/core/content';
import { updateDates } from './lib/dates';
import { fingerprint, META_KEY, metaFingerprint, sameAsLegacy, searchWordsOf, type ChangeEntry, type LegacyEntry } from './lib/changes';

const root = join(import.meta.dirname, '..');
const { values } = parseArgs({ options: { note: { type: 'string' }, only: { type: 'string' } } });
const note = values.note?.trim();
const only = values.only ? new Set(values.only.split(',').map((s) => s.trim())) : undefined;
const file = join(root, 'data', 'content-changes.json');
const data = JSON.parse(readFileSync(file, 'utf8')) as { $comment: string; changes: Record<string, ChangeEntry> };
const legacy = JSON.parse(readFileSync(join(root, 'data', 'legacy-snapshot.json'), 'utf8')) as Record<string, Record<string, LegacyEntry>>;
const faq = loadFaq();

const next: Record<string, ChangeEntry> = {};
const missing: string[] = [];
const changed: string[] = [];
const skipped: string[] = [];

// with --only, other keys are left as they are (the parity test stays red for them)
const selected = (key: string) => !only || only.has(key);

function renew(key: string, hash: string, entry: ChangeEntry) {
  if (entry.hash === hash) {
    next[key] = entry;
    return;
  }
  if (!selected(key)) {
    next[key] = entry;
    skipped.push(key);
    return;
  }
  changed.push(key);
  const renewed: ChangeEntry = { ...entry, status: 'vorgeschlagen', hash, reason: `${entry.reason}; ${note}` };
  delete renewed.approvedHash; // the approval was for the old wording
  next[key] = renewed;
}

for (const lang of LANGS) {
  for (const q of faq.questions[lang]) {
    const key = `${lang}/${q.id}`;
    const old = (q.legacy ?? []).map((s) => legacy[lang]?.[s]).find(Boolean);
    const hash = fingerprint(q);
    const entry = data.changes[key];
    if (old && sameAsLegacy(q, old)) continue;
    if (entry) renew(key, hash, entry);
    else if (old) missing.push(key);
    else if (!selected(key)) skipped.push(key);
    else {
      changed.push(key);
      next[key] = { reason: `Neue Frage: ${note}`, status: 'vorgeschlagen', kind: 'neu', hash };
    }
  }
  const key = `${lang}/${META_KEY}`;
  const entry = data.changes[key];
  if (!entry) missing.push(key);
  else renew(key, metaFingerprint(faq.meta[lang], searchWordsOf(lang)), entry);
}
if (missing.length) {
  console.error(`Ohne Begründung in data/content-changes.json:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
if (changed.length && (!note || note.length < 10)) {
  console.error(
    `Neuer oder geänderter Wortlaut: bitte mit --note "…" (mindestens 10 Zeichen) beschreiben, was geändert wurde:\n  ${changed.join('\n  ')}`,
  );
  process.exit(1);
}
data.changes = Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const dated = updateDates(faq);
console.log(`${Object.keys(next).length} Abweichungen dokumentiert, ${changed.length} neu oder erneuert, ${dated} neu datiert`);
if (skipped.length) console.log(`Nicht bearbeitet (--only):\n  ${skipped.join('\n  ')}`);
