import { expect, test, type Page } from '@playwright/test';
import { basePath } from '../../src/shared/basePath';
import { COUNTER_URL } from '../../src/shared/counterBoot';

// Visitor counter (G-23, variant 3) on the production build: runs the real counting path. The
// counter normally stays off in automated browsers, so navigator.webdriver is set to false here and
// the counter URL is answered locally (no request leaves the machine).
const BASE = basePath(process.env.BASE_PATH);

async function counterHits(page: Page): Promise<() => number> {
  let hits = 0;
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.route(COUNTER_URL, (route) => {
    hits++;
    return route.fulfill({ status: 200, body: '{"status":"OK"}' });
  });
  return () => hits;
}

async function settled(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}

test.describe('visitor counter (G-23)', () => {
  test.skip(BASE !== '/', 'Previews zählen nicht; geprüft im Test unten');

  test('counts a fresh visit from outside once, not on reload or back/forward', async ({ page }) => {
    const hits = await counterHits(page);
    await page.goto('./?lang=de', { referer: 'https://www.google.com/' });
    await expect.poll(hits).toBe(1);
    await page.reload();
    await settled(page);
    await page.goto('about:blank');
    await page.goBack();
    await settled(page);
    expect(hits()).toBe(1);
  });

  test('counts a visit without referrer', async ({ page }) => {
    const hits = await counterHits(page);
    await page.goto('./?lang=en');
    await expect.poll(hits).toBe(1);
  });

  test('does not count a load coming from another page of the same site', async ({ page, baseURL }) => {
    const hits = await counterHits(page);
    await page.goto('./?lang=de', { referer: new URL('./other.html', baseURL).href });
    await settled(page);
    expect(hits()).toBe(0);
  });
});

test('previews never count (G-39)', async ({ page }) => {
  test.skip(BASE === '/', 'nur mit BASE_PATH (npm run e2e:base)');
  const hits = await counterHits(page);
  await page.goto('./?lang=de', { referer: 'https://www.google.com/' });
  await settled(page);
  expect(hits()).toBe(0);
});

// FAQ: pages that forward or have no React count with the boot script (COUNTER_BOOT_SCRIPT)
test.describe('visitor counter on FAQ forwarding and 404 pages (G-23)', () => {
  test.skip(BASE !== '/', 'Previews zählen nicht');

  test('a legacy URL counts once, its target does not count again', async ({ page }) => {
    const hits = await counterHits(page);
    await page.goto('./de/tab4faq2.html', { referer: 'https://forum.example/' });
    await expect(page).toHaveURL(/Braucht_man_eine_Sicherung_Welche\.html$/);
    await settled(page);
    expect(hits()).toBe(1);
  });

  test('the 404 page counts a visit from a dead link, the next page does not count again', async ({ page }) => {
    const hits = await counterHits(page);
    await page.goto('./de/gibt-es-nicht.html', { referer: 'https://forum.example/' });
    await expect.poll(hits).toBe(1);
    await page.getByRole('link', { name: /Übersicht/ }).click();
    await expect(page).toHaveURL(/\/de\/index\.html$/);
    await settled(page);
    expect(hits()).toBe(1);
  });
});
