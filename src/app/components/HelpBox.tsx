import { useTranslation } from 'react-i18next';

/** "Question not found?" (FAQ-05): official documentation and community channels. */
export function HelpBox() {
  const { t } = useTranslation();
  const links = [
    { url: 'https://kno.wled.ge', label: t('app.docs') },
    { url: 'https://discord.gg/QAh7wJHrRM', label: t('app.discord') },
    { url: 'https://wled.discourse.group', label: t('app.forum') },
    { url: 'https://github.com/wled/WLED/issues', label: t('app.issues') },
  ];
  return (
    <aside className="faq-help mt-5" aria-labelledby="faq-help-title">
      <h2 id="faq-help-title" className="h5">
        {t('app.notFoundTitle')}
      </h2>
      <p className="mb-2">{t('app.notFoundText')}</p>
      <ul className="mb-0">
        {links.map((l) => (
          <li key={l.url}>
            <a href={l.url} rel="noopener">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
