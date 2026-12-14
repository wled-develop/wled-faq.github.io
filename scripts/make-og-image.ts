/**
 * Draws public/og.png (1200×630, the picture of link previews) from the favicon. Run only when the
 * favicon or the layout changes; the file is checked in.
 *
 *   npx tsx scripts/make-og-image.ts
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const root = join(import.meta.dirname, '..');
const icon = readFileSync(join(root, 'src', 'shared', 'favicons', 'faq.svg'), 'base64');
const html = `<body style="margin:0;width:1200px;height:630px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:36px;background:#10151f;color:#fff;
  font-family:'Segoe UI',system-ui,sans-serif">
  <img src="data:image/svg+xml;base64,${icon}" width="240" height="240" alt="">
  <div style="font-size:104px;font-weight:700;line-height:1">WLED FAQ</div>
  <div style="font-size:40px;color:#9fb4d8">wled-faq.github.io</div>
</body>`;

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: join(root, 'public', 'og.png') });
await browser.close();
