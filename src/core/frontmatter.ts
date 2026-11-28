/**
 * Front matter of a question file: `key: <JSON value>` lines between `---` markers. Valid YAML,
 * but parsed without a YAML library (every value is JSON, so there is no ambiguity).
 */
export interface Frontmatter {
  /** language-independent question id (same file name in every language) */
  id: string;
  category: string;
  /** position inside the category */
  order: number;
  title: string;
  /** file name of the page without .html; never change it once published (hard rule 1) */
  slug: string;
  /** former slugs of this page in this language; each gets a redirect page */
  legacy?: string[];
  /** WLED version the answer was checked against, e.g. "16.0.1" */
  checked?: string;
  /** short summary for search results and the meta description (120–155 characters) */
  description?: string;
  /** extra search words: synonyms, colloquial terms ("Passwort vergessen", "Level Shifter") */
  keywords?: string[];
}

const KEYS: (keyof Frontmatter)[] = ['id', 'category', 'order', 'title', 'slug', 'legacy', 'checked', 'description', 'keywords'];

export function formatFrontmatter(fm: Frontmatter): string {
  const lines = KEYS.filter((k) => fm[k] !== undefined).map((k) => `${k}: ${JSON.stringify(fm[k])}`);
  return `---\n${lines.join('\n')}\n---\n\n`;
}

export function parseFrontmatter(file: string, source: string): { fm: Frontmatter; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
  if (!m) throw new Error(`${file}: Front Matter fehlt`);
  const data: Record<string, unknown> = {};
  for (const line of m[1]!.split(/\r?\n/)) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (!kv) throw new Error(`${file}: ungültige Zeile im Front Matter: ${line}`);
    if (!KEYS.includes(kv[1] as keyof Frontmatter)) throw new Error(`${file}: unbekannter Schlüssel "${kv[1]}"`);
    try {
      data[kv[1]!] = JSON.parse(kv[2]!);
    } catch {
      throw new Error(`${file}: Wert von "${kv[1]}" ist kein JSON`);
    }
  }
  for (const k of ['id', 'category', 'title', 'slug'] as const)
    if (typeof data[k] !== 'string' || !data[k]) throw new Error(`${file}: "${k}" fehlt`);
  if (typeof data.order !== 'number') throw new Error(`${file}: "order" fehlt`);
  if (!/^[A-Za-z0-9_]+$/.test(data.slug as string)) throw new Error(`${file}: slug darf nur A-Z, a-z, 0-9 und _ enthalten`);
  return { fm: data as unknown as Frontmatter, body: source.slice(m[0].length) };
}
