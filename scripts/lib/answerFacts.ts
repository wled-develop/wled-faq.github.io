import { JSDOM } from 'jsdom';

/**
 * What a reader gets from an answer, independent of markup: the visible text (images as
 * [img:picN] markers at their position), the links and the images. Old (<br>-joined lines) and
 * new (Markdown paragraphs and lists) answers are equal when these facts are equal.
 */
export interface AnswerFacts {
  text: string;
  links: { href: string; text: string }[];
  images: string[];
}

const BLOCK = new Set([
  'P',
  'LI',
  'UL',
  'OL',
  'TABLE',
  'TR',
  'TD',
  'TH',
  'THEAD',
  'TBODY',
  'DIV',
  'FIGURE',
  'FIGCAPTION',
  'BR',
  'H2',
  'H3',
  'H4',
  'BLOCKQUOTE',
  'PRE',
]);

export function answerFacts(html: string): AnswerFacts {
  const doc = new JSDOM(`<body>${html}</body>`).window.document;
  const images: string[] = [];
  for (const img of [...doc.querySelectorAll('img')]) {
    const name = (img.getAttribute('src') ?? '')
      .split('/')
      .pop()!
      .replace(/\.[a-z0-9]+$/i, '');
    images.push(name);
    img.replaceWith(doc.createTextNode(` [img:${name}] `));
  }
  // figcaptions are new presentation (alt texts), not part of the legacy text
  for (const c of [...doc.querySelectorAll('figcaption')]) c.remove();
  for (const z of [...doc.querySelectorAll('a.faq-zoom')]) z.replaceWith(...z.childNodes);
  const links = [...doc.querySelectorAll('a')].map((a) => ({
    href: (a.getAttribute('href') ?? '').trim(),
    text: norm(a.textContent ?? ''),
  }));
  // list markers are visible text: "1." for ordered, "-" for bullet lists (legacy wrote them by hand)
  for (const list of [...doc.querySelectorAll('ol, ul')]) {
    let n = Number(list.getAttribute('start') ?? 1);
    for (const li of [...list.children].filter((c) => c.tagName === 'LI'))
      li.prepend(doc.createTextNode(list.tagName === 'OL' ? `${n++}. ` : '- '));
  }
  for (const el of [...doc.body.querySelectorAll('*')]) if (BLOCK.has(el.tagName)) el.append(doc.createTextNode(' '));
  return { text: norm(doc.body.textContent ?? ''), links, images };
}

/** "1)" and "1." are the same list marker for the reader. */
const norm = (s: string) =>
  s
    .replace(/\s+/g, ' ')
    .replace(/(^| )(\d+)\) /g, '$1$2. ')
    .trim();
