import type { LangMeta } from '../../src/core/content';
import type { ChangeEntry } from './changes';

type Link = { href: string; text: string };

export interface CompareItem {
  key: string;
  lang: string;
  entry: ChangeEntry;
  oldTitle: string;
  newTitle: string;
  oldText: string;
  newText: string;
  /** share of the legacy word trigrams still in the new text (computed on every run, M-03) */
  kept?: number | undefined;
  oldLinks: Link[];
  newLinks: Link[];
  /** additions the legacy page did not have; all pinned by the hash (N-02) */
  extras: { description: string; checked?: string | undefined; keywords: string[]; notes: string[]; alts: string[] };
  /** published (old) page, if there is one */
  liveUrl?: string | undefined;
  /** path of the new page in the local preview (npm run preview) */
  path: string;
}

export interface MetaItem {
  key: string;
  lang: string;
  entry: ChangeEntry;
  meta: LangMeta;
  searchWords: Record<string, string[]>;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Share of the word trigrams of a that are still in b (0…1). */
export function keptShare(a: string, b: string): number {
  const tri = (s: string) => {
    const w = s
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean);
    return new Set(w.slice(2).map((_, i) => `${w[i]} ${w[i + 1]} ${w[i + 2]}`));
  };
  const x = tri(a);
  const y = tri(b);
  return x.size ? [...x].filter((t) => y.has(t)).length / x.size : 1;
}

/** Word diff (longest common subsequence): removed words in the old text, added words in the new one. */
export function wordDiff(a: string, b: string): { old: string; new: string } {
  const x = a.split(/\s+/).filter(Boolean);
  const y = b.split(/\s+/).filter(Boolean);
  const n = x.length;
  const m = y.length;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) L[i]![j] = x[i] === y[j] ? L[i + 1]![j + 1]! + 1 : Math.max(L[i + 1]![j]!, L[i]![j + 1]!);
  const o: string[] = [];
  const w: string[] = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) {
      o.push(esc(x[i]!));
      w.push(esc(y[j]!));
      i++;
      j++;
    } else if (j < m && (i === n || L[i]![j + 1]! >= L[i + 1]![j]!)) w.push(`<ins>${esc(y[j++]!)}</ins>`);
    else o.push(`<del>${esc(x[i++]!)}</del>`);
  }
  const join = (t: string[]) => t.join(' ').replace(/<\/(ins|del)> <\1>/g, ' ');
  return { old: join(o), new: join(w) };
}

/** Links as a list; links missing on the other side are marked. */
function linkList(links: Link[], other: Link[], tag: 'ins' | 'del'): string {
  if (!links.length) return '<i>keine</i>';
  const key = (l: Link) => `${l.href} ${l.text}`;
  const others = new Set(other.map(key));
  return `<ul>${links
    .map((l) => {
      const item = `${esc(l.text || '(ohne Text)')} → <code>${esc(l.href)}</code>`;
      return `<li>${others.has(key(l)) ? item : `<${tag}>${item}</${tag}>`}</li>`;
    })
    .join('')}</ul>`;
}

function section(it: CompareItem): string {
  const d = wordDiff(it.oldText, it.newText);
  const t = it.oldTitle && it.oldTitle !== it.newTitle ? wordDiff(it.oldTitle, it.newTitle) : null;
  const kept = it.kept === undefined ? '' : ` · ${Math.round(it.kept * 100)} % der alten Formulierungen erhalten`;
  const live = it.liveUrl ? ` · <a href="${esc(it.liveUrl)}">Live-Seite (alter Stand)</a>` : '';
  const x = it.extras;
  const extras = [
    `<b>Beschreibung:</b> ${esc(x.description)}`,
    x.checked ? `<b>Marke:</b> Geprüft mit WLED ${esc(x.checked)}` : '',
    x.keywords.length ? `<b>Suchbegriffe:</b> ${esc(x.keywords.join(', '))}` : '',
    ...x.notes.map((n) => `<b>Bildhinweis:</b> ${n}`),
    ...x.alts.map((a) => `<b>Alt-Text:</b> ${esc(a)}`),
  ]
    .filter(Boolean)
    .map((l) => `<li>${l}</li>`)
    .join('');
  return `<section id="${esc(it.key)}" data-lang="${it.lang}" data-kind="${it.entry.kind}">
<h2><span class="lang">${it.lang.toUpperCase()}</span> ${esc(it.newTitle)} <a href="#${esc(it.key)}" class="anchor">#</a></h2>
<p class="meta"><b>${esc(it.entry.kind)}</b> · ${esc(it.entry.status)} · <code>${esc(it.key)}</code>${kept}${live} · neue Seite: <code>${esc(it.path)}</code> (lokale Vorschau)</p>
<p class="reason">${esc(it.entry.reason)}</p>
<div class="cols">
<div><h3>Alt (veröffentlicht)</h3>${t ? `<p class="title">${t.old}</p>` : ''}<p>${it.oldText ? d.old : '<i>neue Frage</i>'}</p>
<h4>Links</h4>${it.oldText ? linkList(it.oldLinks, it.newLinks, 'del') : '<i>–</i>'}</div>
<div><h3>Neu</h3>${t ? `<p class="title">${t.new}</p>` : ''}<p>${d.new}</p>
<h4>Links</h4>${linkList(it.newLinks, it.oldLinks, 'ins')}
<h4>Ergänzungen</h4><ul class="extras">${extras}</ul></div>
</div>
</section>`;
}

function metaSection(m: MetaItem): string {
  const rows = (Object.entries(m.meta.categories) as [string, string][])
    .map(
      ([id, name]) =>
        `<tr><td><code>${esc(id)}</code></td><td>${esc(name)}</td><td>${esc(m.meta.descriptions?.[id as never] ?? '')}</td></tr>`,
    )
    .join('');
  const words = Object.entries(m.searchWords)
    .map(([id, w]) => `<li><code>${esc(id)}</code>: ${esc(w.join(', '))}</li>`)
    .join('');
  return `<section id="${esc(m.key)}" data-lang="${m.lang}" data-kind="${m.entry.kind}">
<h2><span class="lang">${m.lang.toUpperCase()}</span> Seitentitel, Kategorien und Beschreibungen <a href="#${esc(m.key)}" class="anchor">#</a></h2>
<p class="meta"><b>${esc(m.entry.kind)}</b> · ${esc(m.entry.status)} · <code>${esc(m.key)}</code></p>
<p class="reason">${esc(m.entry.reason)}</p>
<p><b>Titel:</b> ${esc(m.meta.title)} · <b>Untertitel:</b> ${esc(m.meta.subtitle)}</p>
<p><b>Beschreibung der Übersicht:</b> ${esc(m.meta.description ?? '')}</p>
${m.meta.credit ? `<p><b>Übersetzerhinweis:</b> ${esc(m.meta.credit)}</p>` : ''}
<table><thead><tr><th>Kategorie</th><th>Name</th><th>Beschreibung (Suchmaschinen)</th></tr></thead><tbody>${rows}</tbody></table>
${words ? `<h4>Zusätzliche Suchbegriffe (data/search-keywords.json)</h4><ul>${words}</ul>` : ''}
</section>`;
}

/** Self-contained HTML page: everything the owner approves, old next to new (N-01, M-02). */
export function comparePage(items: CompareItem[], metas: MetaItem[] = []): string {
  const total = items.length + metas.length;
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>WLED FAQ: Gegenüberstellung alt und neu</title>
<style>
:root { color-scheme: light dark; --ins: #c8f0c8; --del: #f6c6c6; }
@media (prefers-color-scheme: dark) { :root { --ins: #1f4d2a; --del: #5a2323; } }
body { font: 15px/1.5 system-ui, sans-serif; margin: 0 auto; max-width: 1400px; padding: 1rem; }
header { position: sticky; top: 0; background: Canvas; padding: .5rem 0; border-bottom: 1px solid #8884; z-index: 1; }
section { border-bottom: 1px solid #8884; padding: 1rem 0; }
h2 { font-size: 1.1rem; margin: 0 0 .25rem; }
h3 { font-size: .8rem; text-transform: uppercase; letter-spacing: .05em; opacity: .7; margin: 0 0 .25rem; }
h4 { font-size: .8rem; margin: .75rem 0 .25rem; opacity: .8; }
ul { margin: 0; padding-left: 1.2rem; font-size: .85rem; }
table { border-collapse: collapse; font-size: .85rem; margin: .5rem 0; }
td, th { border: 1px solid #8884; padding: .2rem .4rem; text-align: left; vertical-align: top; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
@media (max-width: 800px) { .cols { grid-template-columns: 1fr; } }
.meta, .reason { font-size: .85rem; margin: .2rem 0; }
.reason { background: #8881; padding: .3rem .5rem; border-radius: 4px; }
.title { font-weight: 600; }
.lang { font-size: .75rem; border: 1px solid currentColor; border-radius: 3px; padding: 0 .3rem; vertical-align: middle; }
.anchor { text-decoration: none; opacity: .4; }
ins { background: var(--ins); text-decoration: none; }
del { background: var(--del); }
label { margin-right: 1rem; }
</style>
</head>
<body>
<header>
<h1 style="font-size:1.3rem;margin:0">WLED FAQ: Gegenüberstellung alt und neu (${total})</h1>
<p style="margin:.25rem 0">Erzeugt mit <code>npm run changes-report</code>. <del>rot</del> = entfallen, <ins>grün</ins> = neu. Bilder erscheinen als [img:picN]. Alles auf dieser Seite ist per Hash festgehalten und wird mit <code>npm run approve-changes</code> freigegeben.</p>
<form id="f">Sprache: ${['de', 'en', 'ru', 'ua'].map((l) => `<label><input type="checkbox" name="lang" value="${l}" checked> ${l.toUpperCase()}</label>`).join('')}
Art: ${['inhaltlich', 'sprachlich', 'technisch', 'neu'].map((k) => `<label><input type="checkbox" name="kind" value="${k}" checked> ${k}</label>`).join('')}</form>
</header>
${metas.map(metaSection).join('\n')}
${items.map(section).join('\n')}
<script>
const f = document.getElementById('f');
f.addEventListener('change', () => {
  const on = (n) => new Set([...f.querySelectorAll('input[name=' + n + ']:checked')].map((i) => i.value));
  const l = on('lang'), k = on('kind');
  for (const s of document.querySelectorAll('section')) s.hidden = !(l.has(s.dataset.lang) && k.has(s.dataset.kind));
});
</script>
</body>
</html>
`;
}
