import { COUNTER_BOOT_SCRIPT, LANG_KEY, RainbowTitle } from '../../shared';
import { BASE, HTML_LANG, SITE_URL, withBase } from '../../core/constants';
import { titleColors } from '../site';

const LANGS = [
  { lang: 'de', name: 'Deutsch', text: 'Antworten auf häufige Fragen zu WLED' },
  { lang: 'en', name: 'English', text: 'Answers to common questions about WLED' },
  { lang: 'ru', name: 'Русский', text: 'Ответы на частые вопросы о WLED' },
  { lang: 'ua', name: 'Українська', text: 'Відповіді на поширені питання про WLED' },
] as const;

/**
 * Entry page "/" (G-12): opens the saved or browser language right away; without JavaScript the
 * visitor picks a language. The legacy site always forwarded to German. A prerendered page (address
 * bar) forwards only once shown, so the counter's boot script above still sees the visit (G-23).
 */
const AUTO = `(function(){try{var s=['de','en','ru','ua'],l=localStorage.getItem('${LANG_KEY}');if(s.indexOf(l)<0){l=null;var b=navigator.languages||[navigator.language];for(var i=0;i<b.length&&!l;i++){var c=(b[i]||'').toLowerCase().split('-')[0];if(c==='uk')c='ua';if(s.indexOf(c)>=0)l=c}}var g=function(){location.replace('${BASE}'+(l||'en')+'/index.html')};if(document.prerendering)document.addEventListener('prerenderingchange',g,{once:true});else g()}catch(e){}})()`;

export const meta = () => [
  { title: 'WLED FAQ – Deutsch · English · Русский · Українська' },
  { name: 'description', content: 'WLED FAQ: Antworten auf häufige Fragen zu WLED. Answers to common questions about WLED.' },
  { tagName: 'link', rel: 'canonical', href: `${SITE_URL}/` },
  ...LANGS.map((l) => ({ tagName: 'link', rel: 'alternate', hrefLang: HTML_LANG[l.lang], href: `${SITE_URL}/${l.lang}/index.html` })),
  { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: `${SITE_URL}/` },
];

export default function Start() {
  return (
    <main id="main" className="container py-5 faq-start">
      {/* forwards at once, so the visit is counted here (G-23); production root only, not in previews */}
      {import.meta.env.PROD && BASE === '/' && <script dangerouslySetInnerHTML={{ __html: COUNTER_BOOT_SCRIPT }} />}
      <script dangerouslySetInnerHTML={{ __html: AUTO }} />
      <RainbowTitle text="WLED FAQ" colors={titleColors} />
      <ul className="list-unstyled row g-3 mt-3">
        {LANGS.map((l) => (
          <li key={l.lang} className="col-12 col-md-6" lang={HTML_LANG[l.lang]}>
            <a className="card card-body h-100 text-decoration-none" href={withBase(`/${l.lang}/index.html`)} hrefLang={HTML_LANG[l.lang]}>
              <span className="h5 mb-1">{l.name}</span>
              <span className="text-body-secondary">{l.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
