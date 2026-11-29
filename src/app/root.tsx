import { useEffect, type ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useParams, useRouteError } from 'react-router';
import '../shared/styles/shared.scss';
import faviconUrl from '../shared/favicons/faq.svg?url';
import { countVisit, initI18n, isPreview, THEME_BOOT_SCRIPT } from '../shared';
import { BASE, HTML_LANG, isLang, LANGS, type FaqLang } from '../core/constants';
import { NotFound } from './components/NotFound';
import de from './locales/de.json';
import en from './locales/en.json';
import ru from './locales/ru.json';
import ua from './locales/ua.json';
import { site } from './site';
import './faq.scss';

const urlLang = typeof location === 'undefined' ? undefined : location.pathname.slice(BASE.length).split('/')[0];
const base = initI18n(site.languages, { de, en, ru, ua }, { lng: isLang(urlLang) ? urlLang : 'en' });
/** one i18next instance per language: every prerendered page renders in the language of its URL */
const instances = Object.fromEntries(
  (['de', 'en', 'ru', 'ua'] as const).map((l) => [l, l === base.language ? base : base.cloneInstance({ lng: l, initAsync: false })]),
) as Record<FaqLang, typeof base>;

/**
 * GitHub Pages also serves /<lang>/index.html as /<lang>/. The client router would match that URL to
 * the alias route and not hydrate the overview (no search, no buttons), so the address is rewritten
 * to the canonical /<lang>/index.html before React Router starts.
 */
const DIR_INDEX_SCRIPT = `(function(){var b=${JSON.stringify(BASE)},p=location.pathname;if(p.indexOf(b)===0&&/^(${LANGS.join('|')})\\/$/.test(p.slice(b.length)))history.replaceState(null,'',p+'index.html'+location.search+location.hash)})()`;

export function useLang(): FaqLang {
  const { lang } = useParams();
  return isLang(lang) ? lang : 'en';
}

export function Layout({ children }: { children: ReactNode }) {
  const lang = useLang();
  return (
    <html lang={HTML_LANG[lang]} data-bs-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        {/* previews under "/<repo>/" are not indexed (G-39) */}
        {isPreview(BASE) && <meta name="robots" content="noindex, nofollow" />}
        {/* favicon from src/shared/favicons (G-38) */}
        <link rel="icon" type="image/svg+xml" href={faviconUrl} />
        {/* theme before first paint (G-07) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        {/* /<lang>/ → /<lang>/index.html before hydration */}
        <script dangerouslySetInnerHTML={{ __html: DIR_INDEX_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        <I18nextProvider i18n={instances[lang]}>{children}</I18nextProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => {
    if (site.counter) countVisit();
  }, []);
  return <Outlet />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return <NotFound />;
}
