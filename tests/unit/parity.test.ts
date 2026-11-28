import { describe, expect, it } from 'vitest';
import changes from '../../data/content-changes.json' with { type: 'json' };
import snapshot from '../../data/legacy-snapshot.json' with { type: 'json' };
import { answerFacts } from '../../scripts/lib/answerFacts';
import { fingerprint, META_KEY, metaFingerprint, searchWordsOf, type ChangeEntry, type LegacyEntry } from '../../scripts/lib/changes';
import { LANGS, loadFaq } from '../../src/core/content';
import { summarize } from '../../src/core/markdown';

const faq = loadFaq();
const legacy = snapshot as Record<string, Record<string, LegacyEntry>>;
const documented = changes.changes as Record<string, ChangeEntry>;

/**
 * Hard rule 2: every answer is either identical to the published legacy answer or a documented
 * change whose wording is pinned by a hash (title, text, links, pictures, description, "checked"
 * mark, search words, alt texts, picture notes). Changing a documented answer again fails this test
 * until the entry is renewed (npm run record-changes -- --note "…"), which also resets its status to
 * "vorgeschlagen". The same holds for content/<lang>/_meta.json (key <lang>/_meta).
 */
describe('parity with the published legacy FAQ (hard rule 2)', () => {
  for (const lang of LANGS) {
    for (const q of faq.questions[lang]) {
      const key = `${lang}/${q.id}`;
      it(key, () => {
        const entry = documented[key];
        const old = (q.legacy ?? []).map((s) => legacy[lang]?.[s]).find(Boolean);
        if (entry) {
          expect(fingerprint(q), `${key}: Wortlaut weicht vom dokumentierten Stand ab, npm run record-changes`).toBe(entry.hash);
          return;
        }
        expect(old, `${key}: neue Frage ohne Eintrag in data/content-changes.json`).toBeTruthy();
        const facts = answerFacts(q.html);
        expect(q.title, 'Frage').toBe(old!.question);
        expect(facts.text, 'Text').toBe(old!.text);
        expect(facts.images, 'Bilder').toEqual(old!.images);
        expect(facts.links, 'Links').toEqual(old!.links);
        // additions the legacy page did not have need an entry, so their wording is pinned (N-02)
        expect(q.checked, 'Prüfstand-Marke ohne Eintrag').toBeUndefined();
        expect(q.keywords ?? [], 'Suchbegriffe ohne Eintrag').toEqual([]);
        expect(q.html, 'Bildhinweis ohne Eintrag').not.toContain('<figcaption');
        expect(q.description, 'eigene Beschreibung ohne Eintrag').toBe(summarize(q.text));
      });
    }
    it(`${lang}/${META_KEY}`, () => {
      const entry = documented[`${lang}/${META_KEY}`];
      expect(entry, `${lang}/${META_KEY}: Eintrag fehlt`).toBeTruthy();
      expect(metaFingerprint(faq.meta[lang], searchWordsOf(lang)), `content/${lang}/_meta.json weicht vom dokumentierten Stand ab`).toBe(
        entry!.hash,
      );
    });
  }

  it('every legacy answer still exists (or was merged/split as documented)', () => {
    const missing: string[] = [];
    for (const lang of LANGS)
      for (const slug of Object.keys(legacy[lang] ?? {}))
        if (!faq.questions[lang].some((q) => (q.legacy ?? []).includes(slug))) missing.push(`${lang}/${slug}`);
    expect(missing).toEqual([]);
  });

  it('every documented change has a reason, a status, a kind and a hash, and belongs to an existing question', () => {
    for (const [k, v] of Object.entries(documented)) {
      expect(v.reason, k).toBeTruthy();
      expect(['vorgeschlagen', 'freigegeben'], k).toContain(v.status);
      expect(['inhaltlich', 'sprachlich', 'technisch', 'neu'], k).toContain(v.kind);
      expect(v.hash, k).toMatch(/^[0-9a-f]{16}$/);
      // an approval only counts for the wording it was given for (M-07)
      if (v.status === 'freigegeben') expect(v.approvedHash, `${k}: freigegeben, aber Wortlaut seit der Freigabe geändert`).toBe(v.hash);
      const [lang, id] = k.split('/') as [(typeof LANGS)[number], string];
      expect(id === META_KEY || faq.questions[lang].some((q) => q.id === id), k).toBe(true);
    }
  });
});
