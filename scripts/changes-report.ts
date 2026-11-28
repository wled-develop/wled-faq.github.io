/**
 * docs/faq-aenderungen.md in the workspace: overview of all deliberate deviations for the owner's
 * approval, generated from data/content-changes.json and the legacy snapshot (review T-03).
 *
 *   npm run changes-report
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS, loadFaq } from '../src/core/content';
import { answerFacts } from './lib/answerFacts';
import { META_KEY, searchWordsOf, type ChangeEntry, type LegacyEntry } from './lib/changes';
import { comparePage, keptShare, type CompareItem, type MetaItem } from './lib/compare-page';

const root = join(import.meta.dirname, '..');
const changes = (JSON.parse(readFileSync(join(root, 'data', 'content-changes.json'), 'utf8')) as { changes: Record<string, ChangeEntry> })
  .changes;
const legacy = JSON.parse(readFileSync(join(root, 'data', 'legacy-snapshot.json'), 'utf8')) as Record<string, Record<string, LegacyEntry>>;
const faq = loadFaq();
const esc = (s: string) => s.replace(/\|/g, '\\|');

const byId = new Map<string, { langs: string[]; entry: ChangeEntry }[]>();
for (const [key, entry] of Object.entries(changes)) {
  const [lang, id] = key.split('/') as [string, string];
  const list = byId.get(id) ?? [];
  const same = list.find((x) => x.entry.reason === entry.reason && x.entry.kind === entry.kind);
  if (same) same.langs.push(lang);
  else list.push({ langs: [lang], entry });
  byId.set(id, list);
}
const title = (id: string) =>
  id === META_KEY
    ? 'Seitentitel, Kategorienamen und Beschreibungen (_meta.json)'
    : ((faq.questions.de.find((q) => q.id === id) ?? faq.questions.en.find((q) => q.id === id))?.title ?? id);
const rows: string[] = [];
for (const [id, list] of [...byId.entries()].sort(([a], [b]) => title(a).localeCompare(title(b), 'de')))
  for (const { langs, entry } of list)
    rows.push(
      `| ${esc(title(id))} | ${langs.map((l) => l.toUpperCase()).join(', ')} | ${entry.kind} | ${entry.status} | ${esc(entry.reason)} |`,
    );

const titleRows: string[] = [];
for (const lang of LANGS)
  for (const q of faq.questions[lang]) {
    const old = (q.legacy ?? []).map((s) => legacy[lang]?.[s]).find(Boolean);
    if (old && old.question !== q.title) titleRows.push(`| ${lang.toUpperCase()} | ${esc(old.question)} | ${esc(q.title)} |`);
  }

const count = (k: ChangeEntry['kind']) => Object.values(changes).filter((c) => c.kind === k).length;
const md = `# FAQ: Änderungen gegenüber dem Altstand (zur Freigabe)

Stand: ${new Date().toISOString().slice(0, 10)}. Erzeugt mit \`npm run changes-report\` aus \`repos/wled-faq.github.io/data/content-changes.json\`. Grundlagen: [faq-recherche](faq-recherche/README.md) (Faktencheck gegen WLED 16.0.1) und [faq-review-fable.md](faq-review-fable.md) (unabhängige Prüfung).

**Gegenüberstellung:** [faq-aenderungen-vergleich.html](faq-aenderungen-vergleich.html) zeigt für jede Sprachfassung den alten Text neben dem neuen, Unterschiede markiert (im Browser öffnen).

**Freigabe:** \`npm run approve-changes -- de/mapping en/mapping\` (einzeln), \`-- --lang de\` oder \`-- --all\`. Der Deploy-Workflow veröffentlicht erst, wenn alle Einträge freigegeben sind (\`npm run check:approved\`).

**Regel 2:** Jede Antwort ist entweder wortgleich mit der veröffentlichten Fassung oder hier aufgeführt. Der Wortlaut jeder Abweichung ist per Hash festgehalten; der Paritätstest schlägt bei jeder weiteren Änderung fehl, bis der Eintrag mit \`npm run record-changes -- --note "…"\` erneuert ist (die Notiz beschreibt die Änderung und wird an die Begründung angehängt) (der Status fällt dann auf „vorgeschlagen“ zurück). Nach deiner Freigabe wird der Status auf „freigegeben“ gesetzt.

**Umfang:** ${Object.keys(changes).length} Sprachfassungen, davon ${count('inhaltlich')} inhaltlich, ${count('sprachlich')} sprachlich, ${count('technisch')} technisch, ${count('neu')} neue Fragen.

## Übergreifend

- **Runde 1 (Recherche):** Sachkorrekturen gegen WLED 16.0.1, 16 neue Fragen (DE/EN), Strukturfehler S1–S4 behoben, RU/UA mit festen Slugs (alte \`tabXfaqY\`-URLs als Weiterleitung), Shop-Auto-Links durch höchstens einen gezielten Produktlink pro Antwort ersetzt.
- **Runde 2 (Prüfbericht):** Altantworten DE/EN sprachlich überarbeitet (einheitliche Begriffe: Pegelwandler/Level Shifter, LED-Streifen, Audioreactive, LedFx; Sie-Form), Titel geglättet und gekürzt, Querverweise als Links, Sachkorrekturen C-01 bis C-22 (u. a. Taster-Standardaktion, „Meteor Smooth“, WPA3, ESP02-Datei, Widerstandswerte), RU/UA-Fachbegriffe, Kategorienamen, Reihenfolge für Einsteiger („Inbetriebnahme“, „Bekannte Probleme“), handgeschriebene Beschreibungen und Suchbegriffe (DE/EN).
- **Prüfstand:** „Geprüft mit WLED 16.0.1“ nur bei versionsabhängigen Antworten, nicht bei reinen Hardware-Antworten.
- **Bilder:** sichtbare Hinweise bei veralteten Screenshots und bei Beispielen mit ESP8266 (\`data/picture-notes.json\`); entfernt: pic26, pic32–38.

## Pro Frage

| Frage | Sprachen | Art | Status | Begründung |
|---|---|---|---|---|
${rows.join('\n')}

## Titel alt → neu (${titleRows.length})

| Sprache | Alt | Neu |
|---|---|---|
${titleRows.join('\n')}
`;
writeFileSync(join(root, '..', '..', 'docs', 'faq-aenderungen.md'), md);

// side-by-side comparison for the approval (N-01, M-02)
const items: CompareItem[] = Object.entries(changes)
  .filter(([k]) => !k.endsWith(`/${META_KEY}`))
  .map(([key, entry]) => {
    const [lang, id] = key.split('/') as [(typeof LANGS)[number], string];
    const q = faq.questions[lang].find((x) => x.id === id)!;
    const old = (q.legacy ?? []).map((s) => legacy[lang]?.[s]).find(Boolean);
    const facts = answerFacts(q.html);
    return {
      key,
      lang,
      entry,
      oldTitle: old?.question ?? '',
      newTitle: q.title,
      oldText: old?.text ?? '',
      newText: facts.text,
      kept: old ? keptShare(old.text, facts.text) : undefined,
      oldLinks: old?.links ?? [],
      newLinks: facts.links,
      extras: {
        description: q.description,
        checked: q.checked,
        keywords: q.keywords ?? [],
        notes: [...q.html.matchAll(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/g)].map((m) => m[1]!),
        alts: [...q.html.matchAll(/<img [^>]*?alt="([^"]*)"/g)].map((m) => m[1]!),
      },
      liveUrl: old ? `https://wled-faq.github.io/${lang}/${q.legacy![0]}.html` : undefined,
      path: `/${lang}/${q.slug}.html`,
    };
  })
  .sort(
    (a, b) => title(a.key.split('/')[1]!).localeCompare(title(b.key.split('/')[1]!), 'de') || LANGS.indexOf(a.lang) - LANGS.indexOf(b.lang),
  );
const metas: MetaItem[] = LANGS.map((lang) => ({
  key: `${lang}/${META_KEY}`,
  lang,
  entry: changes[`${lang}/${META_KEY}`]!,
  meta: faq.meta[lang],
  searchWords: searchWordsOf(lang),
}));
writeFileSync(join(root, '..', '..', 'docs', 'faq-aenderungen-vergleich.html'), comparePage(items, metas));
console.log(`docs/faq-aenderungen.md: ${rows.length} Zeilen, ${titleRows.length} Titeländerungen`);
