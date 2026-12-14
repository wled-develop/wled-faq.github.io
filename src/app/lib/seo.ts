import type { MetaDescriptor } from 'react-router';
import { HTML_LANG, SITE_URL, type FaqLang } from '../../core/constants';
import type { PageData } from './view';

const OG_LOCALE: Record<FaqLang, string> = { de: 'de_DE', en: 'en_US', ru: 'ru_RU', ua: 'uk_UA' };

/**
 * Search engine metadata for a page (F5): title, description, canonical, hreflang alternates
 * (x-default = English), Open Graph and JSON-LD (BreadcrumbList; FAQPage on question pages).
 */
export function pageMeta(d: PageData | undefined): MetaDescriptor[] {
  if (!d) return [{ title: 'WLED FAQ' }];
  const url = SITE_URL + d.path;
  const out: MetaDescriptor[] = [
    { title: d.title },
    { name: 'description', content: d.description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: d.view.kind === 'question' ? 'article' : 'website' },
    { property: 'og:site_name', content: 'WLED FAQ' },
    { property: 'og:title', content: d.view.kind === 'question' ? d.view.title : d.title },
    { property: 'og:description', content: d.description },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: OG_LOCALE[d.lang] },
    // one language neutral picture for link previews (scripts/make-og-image.ts)
    { property: 'og:image', content: `${SITE_URL}/og.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'WLED FAQ' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
  for (const [l, path] of Object.entries(d.alternates) as [FaqLang, string][])
    out.push({ tagName: 'link', rel: 'alternate', hrefLang: HTML_LANG[l], href: SITE_URL + path });
  const xDefault = d.alternates.en ?? d.alternates.de;
  if (xDefault) out.push({ tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: SITE_URL + xDefault });

  const crumbs = [{ name: d.siteTitle, url: `${SITE_URL}/${d.lang}/index.html` }];
  if (d.view.kind === 'category' || d.view.kind === 'question')
    crumbs.push({ name: d.view.category.name, url: SITE_URL + d.view.category.url });
  if (d.view.kind === 'question') crumbs.push({ name: d.view.title, url });
  out.push({
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    },
  });
  if (d.view.kind === 'question')
    out.push({
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: HTML_LANG[d.lang],
        mainEntity: [{ '@type': 'Question', name: d.view.title, acceptedAnswer: { '@type': 'Answer', text: d.view.text } }],
      },
    });
  return out;
}
