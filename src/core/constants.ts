/**
 * Constants and URL builders that are safe in the browser (no Node APIs, no content).
 * Build-time logic that reads content/ lives in content.ts and paths.ts.
 */
import type { Lang } from '../shared/config';

export const LANGS = ['de', 'en', 'ru', 'ua'] as const satisfies readonly Lang[];
export type FaqLang = (typeof LANGS)[number];

export const CATEGORIES = [
  'first-steps',
  'controller',
  'led-strips',
  'wiring',
  'software',
  'settings-2d',
  'presets-playlists',
  'sync',
  'sound-reactive',
  'known-issues',
] as const;
export type CategoryId = (typeof CATEGORIES)[number];

/** Canonical origin; canonical, hreflang and sitemap always point here, also from a preview. */
export const SITE_URL = 'https://wled-faq.github.io';

/**
 * Base path of the build (G-39): "/" in production, "/<repo>/" in a preview. Vite sets BASE_URL
 * from BASE_PATH (vite.config.ts); scripts and unit tests run without Vite and see "/".
 * URL helpers below return paths without the base: the router adds it (basename) and SITE_URL
 * needs none. Hand-written HTML (answers, plain links, fetch) uses withBase().
 */
export const BASE: string = ((import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/').replace(/\/?$/, '/');
export const withBase = (path: string): string => (path.startsWith('/') && !path.startsWith('//') ? BASE + path.slice(1) : path);
/** hreflang / html lang: the legacy site used "ua", the language code for Ukrainian is "uk" */
export const HTML_LANG: Record<FaqLang, string> = { de: 'de', en: 'en', ru: 'ru', ua: 'uk' };
export const ROOT_ALIASES = ['en', 'ru', 'ua'] as const;

export function isLang(l: string | undefined): l is FaqLang {
  return (LANGS as readonly string[]).includes(l ?? '');
}

export const overviewUrl = (lang: FaqLang) => `/${lang}/index.html`;
export const categoryUrl = (lang: FaqLang, c: CategoryId) => `/${lang}/tab${CATEGORIES.indexOf(c) + 1}.html`;
export const questionUrl = (lang: FaqLang, slug: string) => `/${lang}/${slug}.html`;
