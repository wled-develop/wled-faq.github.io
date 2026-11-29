/**
 * Privacy text of the legacy FAQ, verbatim (hard rule 3): inner HTML of the <small> in the privacy
 * accordion of faq_template_<lang>.html. Writes src/app/legal.json. The imprint is shared
 * (src/shared/legal/imprint.json) and no longer extracted.
 *
 *   npm run extract-legal
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { LANGS, LEGACY_REPO } from './lib/legacy';

const out: { _source: string; privacy: Record<string, string> } = {
  _source:
    'verbatim from Wled-Faq faq_template_<lang>.html (#collapsePrivacy, inner HTML of <small>); the imprint is shared (src/shared/legal); do not edit wording without approval (hard rule 3)',
  privacy: {},
};
for (const lang of LANGS) {
  const doc = new JSDOM(readFileSync(join(LEGACY_REPO, `faq_template_${lang}.html`), 'utf8')).window.document;
  const small = doc.querySelector('#collapsePrivacy .accordion-body small');
  if (!small) throw new Error(`${lang}: #collapsePrivacy nicht gefunden`);
  out.privacy[lang] = small.innerHTML.trim();
}
writeFileSync(join(import.meta.dirname, '..', 'src', 'app', 'legal.json'), JSON.stringify(out, null, 2) + '\n');
console.log('Datenschutztext für', LANGS.join(', '));
