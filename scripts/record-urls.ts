/**
 * Adds every page URL of the current content that is not protected yet to data/published-urls.json
 * (hard rule 1, N-03). Append only: once a URL was published, the URL test keeps it alive. Remove an
 * entry by hand only if its page never went live.
 *
 *   npm run record-urls
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadFaq } from '../src/core/content';
import { prerenderPaths } from '../src/core/paths';

const data = join(import.meta.dirname, '..', 'data');
const read = (file: string) => JSON.parse(readFileSync(join(data, file), 'utf8')) as string[];

const legacy = new Set(read('legacy-urls.json'));
const published = read('published-urls.json');
const known = new Set([...legacy, ...published]);
const added = prerenderPaths(loadFaq())
  .filter((p) => p.endsWith('.html') && p !== '/404.html')
  .map((p) => p.slice(1))
  .filter((u) => !known.has(u));

writeFileSync(join(data, 'published-urls.json'), JSON.stringify([...published, ...added].sort(), null, 1) + '\n');
console.log(`${added.length} neue URLs${added.length ? `:\n${added.join('\n')}` : ''}`);
