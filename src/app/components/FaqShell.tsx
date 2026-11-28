import { useEffect, useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';
import { AppFooter, AppHeader, RainbowTitle, saveLanguage, type Lang } from '../../shared';
import type { FaqLang } from '../../core/constants';
import type { PageData } from '../lib/view';
import { site, titleColors } from '../site';
import { HelpBox } from './HelpBox';
import { SearchBox } from './SearchBox';

/**
 * Frame of every FAQ page: shared header and footer, coloured title, search (FAQ-02), category
 * navigation and the "question not found?" box (FAQ-05). The page heading (h1) comes from the page:
 * the coloured title is only the h1 on the overview. The category navigation follows the content in
 * the source (phones show the answer first, U-03/A-03) and is placed left on wide screens by CSS.
 */
export function FaqShell({ data, children, titleIsHeading = false }: { data: PageData; children: ReactNode; titleIsHeading?: boolean }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const catList = useRef<HTMLUListElement>(null);
  const onLanguageChange = (l: Lang) => {
    saveLanguage(l);
    void navigate(data.switchTo[l as FaqLang]);
  };
  const current = data.view.kind === 'overview' ? null : data.view.category.id;
  // keep the active category visible in the horizontally scrolling bar on phones
  useEffect(() => {
    const el = catList.current?.querySelector<HTMLElement>('.active, [aria-current="page"]');
    const bar = catList.current;
    if (el && bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = el.offsetLeft - bar.clientWidth / 2 + el.clientWidth / 2;
  }, [data.path]);
  return (
    <>
      <AppHeader site={site} onLanguageChange={onLanguageChange} />
      <main id="main" className={`container faq-main${titleIsHeading ? '' : ' faq-compact'}`}>
        <div className="faq-hero">
          <Link to={`/${data.lang}/index.html`} className="faq-home text-decoration-none">
            <RainbowTitle text="WLED FAQ" colors={titleColors} as={titleIsHeading ? 'h1' : 'p'} />
          </Link>
          <p className="text-body-secondary mb-3 faq-subtitle">{data.subtitle}</p>
          <SearchBox lang={data.lang} />
        </div>
        <div className="row g-4 mt-1">
          <div className="col-12 col-lg-9 order-lg-2 faq-content">
            {children}
            <HelpBox />
          </div>
          <nav className="col-12 col-lg-3 order-lg-1 faq-cats" aria-label={t('app.categories')}>
            <p className="h6 text-uppercase text-body-secondary d-none d-lg-block">{t('app.categories')}</p>
            <ul className="list-unstyled faq-cat-list" ref={catList}>
              <li>
                <Link to={`/${data.lang}/index.html`} aria-current={data.view.kind === 'overview' ? 'page' : undefined}>
                  {t('app.overview')}
                </Link>
              </li>
              {data.categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to={c.url}
                    aria-current={current === c.id && data.view.kind === 'category' ? 'page' : undefined}
                    className={current === c.id ? 'active' : undefined}
                  >
                    {c.name} <span className="faq-count">{c.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {data.credit && <p className="small text-body-secondary mt-4 mb-0 faq-credit">{data.credit}</p>}
      </main>
      <AppFooter site={site} extraLinks={[{ label: t('app.diyBoards'), url: 'https://github.com/wladwnt/wled' }]} />
    </>
  );
}
