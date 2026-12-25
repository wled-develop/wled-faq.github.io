import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import legacyUrls from '../../data/legacy-urls.json' with { type: 'json' };
import publishedUrls from '../../data/published-urls.json' with { type: 'json' };
import { LANGS, loadFaq } from '../../src/core/content';
import { COUNTER_BOOT_SCRIPT } from '../../src/shared/counterBoot';

async function seriousA11y(page: Page) {
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  return axe.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

// the shared carousel is covered by the template's own tests; masked here because its image can finish
// painting between the two stability screenshots under parallel load
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const lang of ['de', 'en'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test(`overview ${lang} ${theme}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('wled-theme', t), theme);
      await page.goto(`/${lang}/index.html`);
      await expect(page.getByRole('heading', { level: 1, name: 'WLED FAQ' })).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('data-bs-theme', theme);
      expect(await seriousA11y(page)).toEqual([]);
      await page.waitForLoadState('networkidle');
      await expect(page).toHaveScreenshot(`overview-${lang}-${theme}.png`, {
        fullPage: true,
        animations: 'disabled',
        mask: [page.locator('.wled-carousel')],
      });
    });
  }
}

for (const lang of ['ru', 'ua'] as const) {
  test(`overview ${lang}: language, everything translated, translator credit, accessible`, async ({ page }) => {
    await page.goto(`/${lang}/index.html`);
    await expect(page.locator('html')).toHaveAttribute('lang', lang === 'ua' ? 'uk' : 'ru');
    // owner decision 5: all questions translated; the credit from the legacy site exists only for UA
    await expect(page.locator('.faq-untranslated')).toHaveCount(0);
    if (lang === 'ua') await expect(page.locator('.faq-credit')).toContainText('Ігорем Герасiмовим');
    else await expect(page.locator('.faq-credit')).toHaveCount(0);
    expect(await seriousA11y(page)).toEqual([]);
  });
}

test('question page: heading, answer with picture and alt text, related questions', async ({ page }) => {
  await page.goto('/de/Welches_Password_hat_WLED_AP.html');
  await expect(page.getByRole('heading', { level: 1, name: 'Welches Passwort hat der WLED-AP?' })).toBeVisible();
  await expect(page.getByText('wled1234')).toBeVisible();
  await expect(page.locator('.faq-answer img').first()).toHaveAttribute('alt', /Configure Access Point/);
  await expect(page.getByText('Geprüft mit WLED 16.0.1')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Navigationspfad' })).toContainText('Inbetriebnahme');
  expect(await seriousA11y(page)).toEqual([]);
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('question-de.png', {
    fullPage: true,
    animations: 'disabled',
    mask: [page.locator('.wled-carousel')],
  });
});

test('question page with table and many pictures in dark mode', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('wled-theme', 'dark'));
  await page.goto('/en/Which_addressable_LED_types_are_the_brightest.html');
  await expect(page.getByRole('table')).toBeVisible();
  expect(await seriousA11y(page)).toEqual([]);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('category page lists questions with summaries', async ({ page }) => {
  await page.goto('/de/tab4.html');
  await expect(page.getByRole('heading', { level: 1, name: 'Verkabelung' })).toBeVisible();
  await expect(page.locator('.faq-questions li')).toHaveCount(5);
  expect(await seriousA11y(page)).toEqual([]);
});

test('search finds answers by words in the answer text (FAQ-02)', async ({ page }) => {
  await page.goto('/de/index.html');
  const box = page.getByRole('searchbox', { name: 'FAQ durchsuchen' });
  await box.fill('wled1234');
  const hit = page.locator('.faq-search-results a').first();
  await expect(hit).toContainText('Passwort');
  await hit.click();
  await expect(page).toHaveURL(/\/de\/Welches_Password_hat_WLED_AP\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welches Passwort hat der WLED-AP?');
});

test('search tolerates typos and shows a message when nothing matches', async ({ page }) => {
  await page.goto('/en/index.html');
  const box = page.getByRole('searchbox', { name: 'Search the FAQ' });
  await box.fill('microphon');
  await expect(page.locator('.faq-search-results a').first()).toBeVisible();
  await box.fill('xyzqwv');
  await expect(page.locator('.faq-search-results')).toContainText('No results');
});

test('language switch opens the same question in the other language', async ({ page }) => {
  await page.goto('/de/Welches_Password_hat_WLED_AP.html');
  await page.getByLabel('Sprache').selectOption('ua');
  await expect(page).toHaveURL(/\/ua\/What_password_has_WLED_AP\.html$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'uk');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Який пароль має точка доступу WLED-AP?');
});

test('client-side navigation between categories works', async ({ page }) => {
  await page.goto('/en/index.html');
  await page
    .getByRole('navigation', { name: 'Categories' })
    .getByRole('link', { name: /Wiring/ })
    .click();
  await expect(page).toHaveURL(/\/en\/tab4\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Wiring');
});

test('old URLs redirect to the current page (hard rule 1)', async ({ page }) => {
  await page.goto('/ru/tab1faq2.html');
  await expect(page).toHaveURL(/\/ru\/What_password_has_WLED_AP\.html$/);
  await page.goto('/de/tab4faq2.html');
  await expect(page).toHaveURL(/\/de\/Braucht_man_eine_Sicherung_Welche\.html$/);
  await page.goto('/en.html');
  await expect(page).toHaveURL(/\/en\/index\.html$/);
});

test('every URL ever published answers with 200', async ({ request }) => {
  const failed: string[] = [];
  for (const u of [...legacyUrls, ...publishedUrls]) {
    const r = await request.get(`/${u}`, { maxRedirects: 0 });
    if (r.status() !== 200) failed.push(`${u}: ${r.status()}`);
  }
  expect(failed).toEqual([]);
});

test('start page opens the browser language (G-12)', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/de\/index\.html$/);
});

test('unknown pages show the 404 page with links to every language', async ({ page }) => {
  const r = await page.goto('/de/gibt-es-nicht.html');
  expect(r?.status()).toBe(404);
  await expect(page.getByRole('link', { name: /Übersicht/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /overview/ })).toBeVisible();
});

test('sitemap and robots.txt', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>https://wled-faq.github.io/de/Welches_Password_hat_WLED_AP.html</loc>');
  expect(sitemap).toContain('hreflang="uk"');
  expect(sitemap).not.toContain('tab1faq1');
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://wled-faq.github.io/sitemap.xml');
});

test('no horizontal scrolling (G-06)', async ({ page }) => {
  for (const url of ['/de/index.html', '/de/tab2.html', '/de/Wie_steuert_man_analoge_LED_Streifen_an.html', '/ru/index.html']) {
    await page.goto(url);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, url).toBeLessThanOrEqual(0);
  }
});

test('no request to external hosts (G-24)', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => {
    if (!['localhost', ''].includes(new URL(r.url()).hostname)) external.push(r.url());
  });
  await page.goto('/de/Wie_steuert_man_analoge_LED_Streifen_an.html');
  await page.getByRole('searchbox').fill('Taster');
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
});

test('no console errors or hydration warnings', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' || /hydrat/i.test(m.text())) errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  for (const url of ['/de/index.html', '/en/tab9.html', '/ua/What_password_has_WLED_AP.html']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
  }
  expect(errors).toEqual([]);
});

test('start, 404 and the API table page have no serious accessibility violations (A-01, A-02)', async ({ page, browser }) => {
  // the start page itself (its script forwarding to the browser language is disabled here, N-18)
  const ctx = await browser.newContext();
  const start = await ctx.newPage();
  await start.route(/\/$/, async (route) => {
    const res = await route.fetch();
    await route.fulfill({ response: res, body: (await res.text()).replace('location.replace(', 'void(') });
  });
  await start.goto('/');
  await expect(start.locator('main a[hreflang="de"]')).toBeVisible();
  expect(await seriousA11y(start)).toEqual([]);
  await ctx.close();
  await page.goto('/404.html');
  expect(await seriousA11y(page)).toEqual([]);
  await page.goto('/de/Gibt_es_Beispiele_fuer_Presets_API_Befehle.html');
  await expect(page.getByRole('region', { name: 'Tabelle' })).toBeVisible();
  expect(await seriousA11y(page)).toEqual([]);
});

test('language switch on a question opens the same question in the other language (U-06)', async ({ page }) => {
  await page.goto('/de/Welche_GPIOs_kann_ich_verwenden.html');
  await page.getByLabel('Sprache').selectOption('ru');
  await expect(page).toHaveURL(/\/ru\/Which_GPIOs_can_I_use\.html$/);
  await expect(page.locator('main h1')).toHaveText('Какие GPIO можно использовать?');
});

for (const [lang, query, expected] of [
  ['de', 'Passwort vergessen', 'Passwort'],
  ['de', 'level shifter', 'Pegelwandler'],
  ['de', 'Stromverbrauch', 'Aus-Zustand'],
  ['de', 'Kabelquerschnitt', 'Querschnitt'],
  ['en', 'forgot password', 'password'],
  ['en', 'wire gauge', 'cross-section'],
  ['ru', 'update', 'обновиться до WLED 16'],
  // N-10: native words find the questions translated in round 5; "gpio 2" means the pin, not the 2D matrix
  ['ru', 'обновление', 'обновиться до WLED 16'],
  ['ua', 'оновлення', 'до WLED 16'],
  ['ru', 'вайфай', 'Wi-Fi'],
  ['en', 'bootloop', 'boot loop'],
  ['de', 'gpio 2', 'GPIO'],
] as const) {
  test(`search "${query}" (${lang}) finds a matching question (U-01)`, async ({ page }) => {
    await page.goto(`/${lang}/index.html`);
    await page.getByRole('searchbox').fill(query);
    await expect(page.locator('.faq-search-results a').first()).toContainText(expected);
  });
}

test('Enter in the search box opens the first result (U-02)', async ({ page }) => {
  await page.goto('/en/index.html');
  const box = page.getByRole('searchbox');
  await box.fill('wled1234');
  await expect(page.locator('.faq-search-results a').first()).toBeVisible();
  await box.press('Enter');
  await expect(page).toHaveURL(/\/en\/What_password_has_WLED_AP\.html$/);
});

test('links between questions and picture zoom links work (C-11, U-05)', async ({ page }) => {
  await page.goto('/de/Was_ist_ein_Preset_in_WLED_SW.html');
  await page
    .locator('.faq-answer')
    .getByRole('link', { name: /zeitgesteuert/ })
    .click();
  await expect(page).toHaveURL(/\/de\/Wie_lasse_ich_Presets_zeitgesteuert_laufen\.html$/);
  await page.goto('/de/Welches_Password_hat_WLED_AP.html');
  await expect(page.locator('.faq-answer a.faq-zoom').first()).toHaveAttribute('href', /\/pictures\/pic8\.webp$/);
});

test('on phones the answer starts near the top of question pages (U-03)', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'phone layout only');
  // in every language the page with the longest title (N-18, M-09): the answer must still start in the upper half
  const faq = loadFaq();
  for (const lang of LANGS) {
    const longest = [...faq.questions[lang]].sort((a, b) => b.title.length - a.title.length)[0]!;
    await page.goto(`/${lang}/${longest.slug}.html`);
    const answer = await page.locator('.faq-answer').boundingBox();
    expect(answer!.y, `${lang}: ${longest.title}`).toBeLessThan(500);
  }
});

test('after navigation the focus is on the new page heading (A-03, N-09)', async ({ page }) => {
  await page.goto('/de/index.html');
  await page.locator('main').getByRole('link', { name: 'Controller', exact: true }).first().click();
  await expect(page).toHaveURL(/\/de\/tab2\.html$/);
  await expect(page.locator('main h1')).toBeFocused();
  await page.locator('main').getByRole('link', { name: 'Welche GPIOs kann ich verwenden?' }).click();
  await expect(page).toHaveURL(/Welche_GPIOs_kann_ich_verwenden\.html$/);
  await expect(page.locator('main h1')).toBeFocused();
  await page.locator('nav.faq-cats').getByRole('link', { name: 'Verkabelung' }).click();
  await expect(page).toHaveURL(/\/de\/tab4\.html$/);
  await expect(page.locator('main h1')).toBeFocused();
});

test('redirect pages name the target in its language and are not noindex (S-03)', async ({ request }) => {
  const html = await (await request.get('/ru/tab1faq2.html')).text();
  expect(html).toContain('<html lang="ru">');
  expect(html).toContain('Эта страница переехала:');
  expect(html).not.toContain('noindex');
});

test('pages that forward right away count the visit themselves, normal pages do not (G-23)', async ({ request }) => {
  for (const url of ['/', '/ru/tab1faq2.html', '/en.html', '/404.html'])
    expect(await (await request.get(url)).text(), url).toContain(COUNTER_BOOT_SCRIPT);
  expect(await (await request.get('/de/index.html')).text()).not.toContain('__wledVisitCounted');
});
