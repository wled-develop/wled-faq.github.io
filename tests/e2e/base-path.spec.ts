import { expect, test, type Page } from '@playwright/test';
import legacyUrls from '../../data/legacy-urls.json' with { type: 'json' };
import publishedUrls from '../../data/published-urls.json' with { type: 'json' };
import { basePath } from '../../src/shared/basePath';

// Runs only via `npm run e2e:base` (G-39): the FAQ built for a preview under "/<repo>/".
const BASE = basePath(process.env.BASE_PATH);
test.skip(BASE === '/', 'nur mit BASE_PATH (npm run e2e:base)');
test.describe.configure({ mode: 'serial' });
test.use({ locale: 'de-DE' });

function watch(page: Page) {
  const outside: string[] = [];
  const failed: string[] = [];
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (u.hostname === 'localhost' && !u.pathname.startsWith(BASE)) outside.push(u.pathname);
  });
  page.on('response', (r) => {
    if (new URL(r.url()).hostname === 'localhost' && r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
  });
  return { outside, failed };
}

async function clean(page: Page, w: ReturnType<typeof watch>) {
  await page.waitForLoadState('networkidle');
  expect(w.outside, 'Anfragen außerhalb des Basispfads').toEqual([]);
  expect(w.failed, 'fehlgeschlagene Anfragen').toEqual([]);
}

test('start page forwards to the language overview below the base path, preview is not indexed', async ({ page }) => {
  const w = watch(page);
  await page.goto(BASE);
  await expect(page).toHaveURL(new RegExp(`${BASE}de/index\\.html$`));
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  // canonical stays on the production domain
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://wled-faq.github.io/de/index.html');
  await clean(page, w);
});

test('question page: picture, link to another question, navigation and language switch stay below the base path', async ({ page }) => {
  const w = watch(page);
  await page.goto(`${BASE}de/Unterstuetzt_WLED_2D_LED_Matrizen.html`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const img = page.locator('.faq-figure img').first();
  await expect(img).toHaveAttribute('src', new RegExp(`^${BASE}pictures/`));
  expect(await img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  const links = await page.locator('main a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
  expect(links.length).toBeGreaterThan(3);
  expect(links.filter((h) => !h.startsWith(BASE))).toEqual([]);
  // client navigation to the linked question
  await page.locator('main .faq-answer a[href*="/de/"]').first().click();
  await expect(page).toHaveURL(new RegExp(`^http://localhost:\\d+${BASE}de/`));
  await clean(page, w);
});

test('search loads its index and opens the hit below the base path', async ({ page }) => {
  const w = watch(page);
  await page.goto(`${BASE}de/index.html`);
  await page.getByRole('searchbox', { name: 'FAQ durchsuchen' }).fill('wled1234');
  const hit = page.locator('.faq-search-results a').first();
  await expect(hit).toContainText('Passwort');
  await hit.click();
  await expect(page).toHaveURL(new RegExp(`${BASE}de/Welches_Password_hat_WLED_AP\\.html$`));
  await clean(page, w);
});

test('the folder address /<lang>/ becomes /<lang>/index.html and the page works (search)', async ({ page }) => {
  const w = watch(page);
  await page.goto(`${BASE}de/`);
  await expect(page).toHaveURL(new RegExp(`${BASE}de/index\\.html$`));
  await page.getByRole('searchbox', { name: 'FAQ durchsuchen' }).fill('wled1234');
  await expect(page.locator('.faq-search-results a').first()).toContainText('Passwort');
  await clean(page, w);
});

test('old URLs redirect below the base path; unknown pages show the 404 page', async ({ page }) => {
  for (const url of [BASE, `${BASE}de/tab4faq2.html`, `${BASE}404.html`])
    expect(await (await page.request.get(url)).text(), `${url}: previews are not counted (G-39)`).not.toContain('__wledVisitCounted');
  await page.goto(`${BASE}de/tab4faq2.html`);
  await expect(page).toHaveURL(new RegExp(`${BASE}de/Braucht_man_eine_Sicherung_Welche\\.html$`));
  const r = await page.goto(`${BASE}de/gibt-es-nicht.html`);
  expect(r?.status()).toBe(404);
  const href = await page.getByRole('link', { name: /Übersicht/ }).getAttribute('href');
  expect(href).toBe(`${BASE}de/index.html`);
});

test('every URL ever published answers with 200 below the base path', async ({ request }) => {
  const failed: string[] = [];
  for (const u of [...legacyUrls, ...publishedUrls]) {
    const r = await request.get(`${BASE}${u}`, { maxRedirects: 0 });
    if (r.status() !== 200) failed.push(`${u}: ${r.status()}`);
  }
  expect(failed).toEqual([]);
});
