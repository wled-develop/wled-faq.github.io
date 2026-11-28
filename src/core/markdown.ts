import { Marked, Renderer, type Tokens } from 'marked';
import autolinks from '../../data/autolinks.json' with { type: 'json' };
import notes from '../../data/picture-notes.json' with { type: 'json' };
import { withBase } from './constants';
import pictures from '../../data/pictures.json' with { type: 'json' };
import alts from '../../data/picture-alt.json' with { type: 'json' };
import type { Lang } from '../shared/config';

export interface AutoLink {
  term: string;
  url: string;
  text?: string;
}

/** Target of an internal link [text](faq:<id>), resolved per language at build time (C-11). */
export interface LinkTarget {
  url: string;
  title: string;
  /** set when the question only exists in another language (missing translation) */
  hreflang?: string;
}
export type LinkResolver = (id: string) => LinkTarget | undefined;

type PictureMeta = { width: number; height: number };
const PICS = pictures as Record<string, PictureMeta>;
const ALTS = alts as unknown as Record<string, Partial<Record<Lang, string>>>;
const NOTES = notes as unknown as Record<string, Partial<Record<Lang, string>>>;
const TABLE_LABEL: Record<Lang, string> = { de: 'Tabelle', en: 'Table', ru: 'Таблица', ua: 'Таблиця' };
const ZOOM_LABEL: Record<Lang, string> = {
  de: 'Bild vergrößern',
  en: 'Enlarge image',
  ru: 'Увеличить изображение',
  ua: 'Збільшити зображення',
};

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isExternal = (href: string) => /^https?:\/\//.test(href);

/**
 * Link the terms of the central link map (FAQ-06) in rendered HTML: only in text (never inside a
 * link, code or tag), only at word boundaries, only the first occurrence of each target per answer;
 * longest term first, so "WLED-калькулятора" wins over "WLED-калькулятор".
 */
export function applyAutoLinks(html: string, links: readonly AutoLink[] = autolinks.links): string {
  const sorted = [...links].sort((a, b) => b.term.length - a.term.length);
  const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${sorted.map((l) => escapeRe(escapeHtml(l.term))).join('|')})(?![\\p{L}\\p{N}])`, 'gu');
  const byTerm = new Map(sorted.map((l) => [escapeHtml(l.term), l]));
  const done = new Set<string>();
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part, i) => {
      if (i % 2) {
        if (/^<(a|code|pre)[\s>]/i.test(part)) skip++;
        else if (/^<\/(a|code|pre)>/i.test(part)) skip = Math.max(0, skip - 1);
        return part;
      }
      if (skip > 0) return part;
      return part.replace(re, (m) => {
        const l = byTerm.get(m)!;
        if (done.has(l.url)) return m;
        done.add(l.url);
        return `<a href="${escapeHtml(withBase(l.url))}">${l.text ? escapeHtml(l.text) : m}</a>`;
      });
    })
    .join('');
}

/** Rendered answer HTML for one language. Pictures: ![](picN); other questions: [text](faq:id). */
export function renderMarkdown(md: string, lang: Lang, resolve: LinkResolver = () => undefined): string {
  const marked = new Marked({ gfm: true, breaks: false });
  const missing: string[] = [];
  marked.use({
    // bare URLs are not linked: answers contain placeholders such as http://YourWLEDIP/edit
    tokenizer: { url: () => undefined },
    renderer: {
      image({ href, text }: Tokens.Image) {
        const meta = PICS[href];
        if (!meta) throw new Error(`Bild "${href}" fehlt in data/pictures.json`);
        const alt = text || ALTS[href]?.[lang] || ALTS[href]?.en || '';
        const src = withBase(`/pictures/${href}.webp`);
        const note = NOTES[href]?.[lang] ?? NOTES[href]?.en;
        // the link opens the full-size picture (readable labels on phones), works without JavaScript
        return (
          `<figure class="faq-figure"><a class="faq-zoom" href="${src}" title="${ZOOM_LABEL[lang]}">` +
          `<img src="${src}" alt="${escapeHtml(alt)}" width="${meta.width}" height="${meta.height}" loading="lazy" decoding="async" class="img-fluid faq-picture"></a>` +
          (note ? `<figcaption class="faq-note">${escapeHtml(note)}</figcaption>` : '') +
          '</figure>'
        );
      },
      link({ href, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        if (href.startsWith('faq:')) {
          const target = resolve(href.slice(4));
          if (!target) {
            missing.push(href);
            return inner;
          }
          const text = inner.trim() ? inner : escapeHtml(target.title);
          const hl = target.hreflang ? ` hreflang="${target.hreflang}" lang="${target.hreflang}"` : '';
          return `<a href="${escapeHtml(withBase(target.url))}"${hl}>${text}</a>`;
        }
        return isExternal(href)
          ? `<a href="${escapeHtml(href)}" rel="noopener">${inner}</a>`
          : `<a href="${escapeHtml(withBase(href))}">${inner}</a>`;
      },
      table(token: Tokens.Table) {
        return wrapTable(Renderer.prototype.table.call(this, token), lang);
      },
    },
  });
  let html = marked.parse(md, { async: false });
  if (missing.length) throw new Error(`Verweis auf unbekannte Frage: ${missing.join(', ')}`);
  // figures stand on their own (no <p> around a <figure>)
  html = html.replace(/<p>(<figure class="faq-figure">[\s\S]*?<\/figure>)<\/p>/g, '$1');
  // raw HTML tables from the legacy content get the same scroll box
  html = html.replace(/<table class="table">([\s\S]*?)<\/table>/g, (_, inner: string) =>
    wrapTable(`<table class="table">${inner}</table>`, lang),
  );
  return applyAutoLinks(html);
}

/** Wide tables scroll inside their own box (G-06); the box is keyboard-focusable (axe scrollable-region-focusable). */
function wrapTable(table: string, lang: Lang): string {
  return `<div class="table-responsive" tabindex="0" role="region" aria-label="${TABLE_LABEL[lang]}">${table}</div>`;
}

/** Plain text of rendered HTML (search index, meta description); figure captions are left out. */
export function plainText(html: string): string {
  return html
    .replace(/<figcaption[\s\S]*?<\/figcaption>/g, ' ')
    .replace(/<(br|\/p|\/li|\/td|\/th|\/tr)[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** First sentences up to ~155 characters, cut at a word boundary (fallback meta description). */
export function summarize(text: string, max = 155): string {
  const t = text.replace(/^(Ja|Nein|Yes|No|Да|Нет|Так|Ні)\.\s+/, '');
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence > 80) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + ' …';
}
