/**
 * Owner approval of documented content changes (hard rule 2, review 2 N-03).
 *
 *   npm run approve-changes -- de/mapping en/mapping   approve these entries
 *   npm run approve-changes -- --lang de               approve all entries of one language
 *   npm run approve-changes -- --all                   approve everything that is "vorgeschlagen"
 *   npm run check:approved                             fails while an entry is "vorgeschlagen" (deploy.yml)
 *
 * Only the owner approves; agents run this only after the owner's explicit approval (AGENTS.md). An entry is approved with the hash it
 * has now (approvedHash); a later change of the wording renews the hash (record-changes), removes the
 * approval and sets the status back to "vorgeschlagen". check:approved requires approvedHash === hash.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { isApproved, type ChangeEntry } from './lib/changes';

const file = join(import.meta.dirname, '..', 'data', 'content-changes.json');
const data = JSON.parse(readFileSync(file, 'utf8')) as { $comment: string; changes: Record<string, ChangeEntry> };
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { check: { type: 'boolean' }, all: { type: 'boolean' }, lang: { type: 'string' } },
});
const open = Object.entries(data.changes)
  .filter(([, v]) => !isApproved(v))
  .map(([k]) => k);

if (values.check) {
  if (open.length) {
    console.error(`${open.length} Änderungen sind noch nicht freigegeben (docs/faq-aenderungen.md):\n  ${open.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`Alle ${Object.keys(data.changes).length} Änderungen freigegeben`);
  process.exit(0);
}

const keys = values.all ? open : values.lang ? open.filter((k) => k.startsWith(`${values.lang}/`)) : positionals;
if (!keys.length) {
  console.error('Nichts angegeben: Schlüssel wie de/mapping, --lang de oder --all');
  process.exit(1);
}
const unknown = keys.filter((k) => !data.changes[k]);
if (unknown.length) {
  console.error(`Unbekannt: ${unknown.join(', ')}`);
  process.exit(1);
}
for (const k of keys) {
  const e = data.changes[k]!;
  e.status = 'freigegeben';
  e.approvedHash = e.hash;
}
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`${keys.length} freigegeben, ${open.length - keys.filter((k) => open.includes(k)).length} noch offen`);
