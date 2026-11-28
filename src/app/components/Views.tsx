import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { FaqLang } from '../../core/constants';
import type { PageData, PageView, QuestionLink } from '../lib/view';

const LANG_NAME: Record<FaqLang, string> = { de: 'Deutsch', en: 'English', ru: 'Русский', ua: 'Українська' };
const HREFLANG: Record<FaqLang, string> = { de: 'de', en: 'en', ru: 'ru', ua: 'uk' };

function QuestionList({ items, withDescription = false }: { items: QuestionLink[]; withDescription?: boolean }) {
  return (
    <ul className={`faq-questions list-unstyled${withDescription ? ' with-description' : ''}`}>
      {items.map((q) => (
        <li key={q.id}>
          <Link to={q.url} hrefLang={q.lang ? HREFLANG[q.lang] : undefined} lang={q.lang ? HREFLANG[q.lang] : undefined}>
            {q.title}
          </Link>
          {withDescription && q.description && <p className="small text-body-secondary mb-0">{q.description}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Questions that exist only in another language yet (FAQ-04: missing translations are shown). */
function Untranslated({ items, grouped = false }: { items: QuestionLink[]; grouped?: boolean }) {
  const { t } = useTranslation();
  if (!items.length) return null;
  const groups = grouped ? [...new Set(items.map((q) => q.category ?? ''))] : [''];
  return (
    <section className="faq-untranslated mt-4" aria-labelledby="faq-untranslated">
      <h2 id="faq-untranslated" className="h6">
        {t('app.untranslatedTitle')}
      </h2>
      <p className="small text-body-secondary mb-2">{t('app.untranslatedText', { language: LANG_NAME[items[0]!.lang!] })}</p>
      {groups.map((g) => (
        <div key={g}>
          {grouped && <h3 className="h6 mt-3 mb-1">{g}</h3>}
          <QuestionList items={grouped ? items.filter((q) => (q.category ?? '') === g) : items} />
        </div>
      ))}
    </section>
  );
}

function Breadcrumbs({ data, current }: { data: PageData; current?: string }) {
  const { t } = useTranslation();
  const v = data.view;
  return (
    <nav aria-label={t('app.breadcrumb')}>
      <ol className="breadcrumb small mb-2">
        <li className="breadcrumb-item">
          <Link to={`/${data.lang}/index.html`}>{t('app.overview')}</Link>
        </li>
        {v.kind !== 'overview' && current && (
          <li className="breadcrumb-item">
            <Link to={v.category.url}>{v.category.name}</Link>
          </li>
        )}
        <li className="breadcrumb-item active" aria-current="page">
          {current ?? (v.kind !== 'overview' ? v.category.name : t('app.overview'))}
        </li>
      </ol>
    </nav>
  );
}

export function OverviewView({ view }: { view: Extract<PageView, { kind: 'overview' }> }) {
  const { t } = useTranslation();
  return (
    <>
      <p className="lead">{t('app.intro')}</p>
      <div className="faq-overview">
        {view.sections.map((s) => (
          <section key={s.category.id} aria-labelledby={`cat-${s.category.id}`} className="faq-section">
            <h2 id={`cat-${s.category.id}`} className="h5">
              <Link to={s.category.url}>{s.category.name}</Link>
            </h2>
            <QuestionList items={s.questions} />
          </section>
        ))}
      </div>
      <Untranslated items={view.untranslated} grouped />
    </>
  );
}

export function CategoryView({ data, view }: { data: PageData; view: Extract<PageView, { kind: 'category' }> }) {
  const { t } = useTranslation();
  return (
    <>
      <Breadcrumbs data={data} />
      <h1 className="h2" tabIndex={-1}>
        {view.category.name}
      </h1>
      <p className="text-body-secondary">{t('app.questions', { count: view.questions.length })}</p>
      <QuestionList items={view.questions} withDescription />
      <Untranslated items={view.untranslated} />
    </>
  );
}

export function QuestionView({ data, view }: { data: PageData; view: Extract<PageView, { kind: 'question' }> }) {
  const { t } = useTranslation();
  const others = (Object.entries(data.alternates) as [FaqLang, string][]).filter(([l]) => l !== data.lang);
  return (
    <article className="faq-article">
      <Breadcrumbs data={data} current={view.title} />
      <h1 className="h2" tabIndex={-1}>
        {view.title}
      </h1>
      {view.checked && <p className="faq-checked">{t('app.checked', { version: view.checked })}</p>}
      {/* answer HTML is rendered at build time from the reviewed Markdown in content/ */}
      <div className="faq-answer" dangerouslySetInnerHTML={{ __html: view.html }} />
      {others.length > 0 && (
        <p className="small text-body-secondary mt-4">
          {t('app.otherLanguages')}{' '}
          {others.map(([l, url], i) => (
            <span key={l}>
              {i > 0 && ' · '}
              <Link to={url} hrefLang={HREFLANG[l]} lang={HREFLANG[l]}>
                {LANG_NAME[l]}
              </Link>
            </span>
          ))}
        </p>
      )}
      <nav className="faq-prevnext d-flex flex-wrap justify-content-between gap-3 mt-4" aria-label={`${t('app.prev')} / ${t('app.next')}`}>
        {view.prev ? (
          <Link to={view.prev.url} rel="prev" className="faq-prev">
            <span className="d-block small text-body-secondary">← {t('app.prev')}</span>
            {view.prev.title}
          </Link>
        ) : (
          <span />
        )}
        {view.next && (
          <Link to={view.next.url} rel="next" className="faq-next text-end">
            <span className="d-block small text-body-secondary">{t('app.next')} →</span>
            {view.next.title}
          </Link>
        )}
      </nav>
      {view.related.length > 0 && (
        <section className="mt-5" aria-labelledby="faq-related">
          <h2 id="faq-related" className="h5">
            {t('app.related', { category: view.category.name })}
          </h2>
          <QuestionList items={view.related} />
          {view.relatedMore && (
            <p className="small mt-2">
              <Link to={view.category.url}>{t('app.allInCategory', { category: view.category.name })}</Link>
            </p>
          )}
        </section>
      )}
    </article>
  );
}
