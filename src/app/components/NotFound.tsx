import { RainbowTitle } from '../../shared';
import { withBase } from '../../core/constants';
import { titleColors } from '../site';

const TEXT = [
  { lang: 'de', html: 'de', title: 'Diese Seite gibt es nicht (mehr).', link: 'Zur Übersicht (Deutsch)' },
  { lang: 'en', html: 'en', title: 'This page does not exist (any more).', link: 'Go to the overview (English)' },
  { lang: 'ru', html: 'ru', title: 'Такой страницы нет.', link: 'К обзору (русский)' },
  { lang: 'ua', html: 'uk', title: 'Такої сторінки немає.', link: 'До огляду (українська)' },
] as const;

/** 404 page (GitHub Pages serves /404.html for unknown paths); language neutral. */
export function NotFound() {
  return (
    <main id="main" className="container py-5 faq-notfound">
      <RainbowTitle text="WLED FAQ" colors={titleColors} as="p" />
      <h1 className="h3">404</h1>
      <ul className="list-unstyled d-grid gap-3 mt-4">
        {TEXT.map((x) => (
          <li key={x.lang} lang={x.html}>
            <span className="d-block">{x.title}</span>
            <a href={withBase(`/${x.lang}/index.html`)}>{x.link}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
