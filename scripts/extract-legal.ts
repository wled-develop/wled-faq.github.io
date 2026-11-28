/**
 * Legal texts of the legacy FAQ, verbatim (hard rule 3): inner HTML of the <small> in the imprint
 * and privacy accordion of faq_template_<lang>.html. Writes src/app/legal.json.
 *
 *   npm run extract-legal
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { LANGS, LEGACY_REPO } from './lib/legacy';

const out: { _source: string; imprint: Record<string, string>; privacy: Record<string, string> } = {
  _source:
    'verbatim from Wled-Faq faq_template_<lang>.html (#collapseImprint, #collapsePrivacy, inner HTML of <small>); do not edit wording without approval (hard rule 3)',
  imprint: {},
  privacy: {},
};
for (const lang of LANGS) {
  const doc = new JSDOM(readFileSync(join(LEGACY_REPO, `faq_template_${lang}.html`), 'utf8')).window.document;
  for (const [key, id] of [
    ['imprint', 'collapseImprint'],
    ['privacy', 'collapsePrivacy'],
  ] as const) {
    const small = doc.querySelector(`#${id} .accordion-body small`);
    if (!small) throw new Error(`${lang}: #${id} nicht gefunden`);
    out[key][lang] = small.innerHTML.trim();
  }
}
writeFileSync(join(import.meta.dirname, '..', 'src', 'app', 'legal.json'), JSON.stringify(out, null, 2) + '\n');
console.log('Rechtstexte für', LANGS.join(', '));
