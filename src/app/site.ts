import type { SiteConfig } from '../shared';
import legal from './legal.json';

/** FAQ site configuration; title and colours from the legacy page (G-35, "violett" corrected). */
export const site: SiteConfig = {
  tool: 'faq',
  title: { de: 'WLED FAQ', en: 'WLED FAQ', ru: 'WLED FAQ', ua: 'WLED FAQ' },
  languages: ['de', 'en', 'ru', 'ua'],
  legal: { imprint: legal.imprint, privacy: legal.privacy },
  counter: true,
};

export const titleColors = ['red', 'orange', 'darkblue', 'lightpink', 'blue', 'violet', 'orchid'];
