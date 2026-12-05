import { expect, open, overflowX, test, topOf } from './fixtures';

test('home lists every story in both languages', async ({ page }) => {
  await open(page, 'en');
  await expect(page.locator('.home-title')).toHaveText('Stories');
  await expect(page.locator('a.story-card')).toHaveCount(2);
  await expect(page.locator('a.story-card').first()).toContainText('Point of view');

  await page.locator('.locales button', { hasText: 'DE' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('a.story-card').last()).toContainText('in 10 Minuten');
});

test('the chosen language survives a reload', async ({ page }) => {
  await open(page, 'en');
  await page.locator('.locales button', { hasText: 'DE' }).click();
  await page.goto(page.url().replace(/\?lang=en/, ''));
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('the brand typeface is loaded - also in the export', async ({ page }) => {
  await open(page, 'en');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('700 16px "Inter Variable"'))).toBe(true);
  const family = await page.locator('.home-title').evaluate((element) => getComputedStyle(element).fontFamily);
  expect(family).toContain('Inter');
});

test('a story card opens the story and the logo leads home', async ({ page }) => {
  await open(page, 'en');
  await page.locator('a.story-card', { hasText: 'Larkspur' }).click();
  await expect(page).toHaveURL(/#larkspur-pov$/);
  await expect(page.locator('.story-hero-title')).toContainText('releases on demand');
  await expect(page).toHaveTitle(/Larkspur/);
  await expect(page.locator('.print-button')).toBeVisible();

  await page.locator('a.brand').click();
  await expect(page.locator('.home-title')).toBeVisible();
  // the home page starts at the top, also after a long story
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

for (const [name, viewport] of [
  ['desktop', { width: 1280, height: 720 }],
  ['mobile', { width: 390, height: 844 }]
] as const) {
  test(`a deep link lands on its chapter with the title in view (${name})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, 'de', 'larkspur-pov/roadmap');
    await expect.poll(() => topOf(page, 'roadmap'), { message: 'section at the top' }).toBeLessThan(80);
    // stays there once the font and the chapters above have settled
    await page.waitForTimeout(1200);
    const title = page.locator('#roadmap .story-title');
    const box = await title.boundingBox();
    expect(box!.y, 'title below the sticky navigation').toBeGreaterThan(100);
    expect(box!.y + box!.height).toBeLessThan(viewport.height);
  });

  test(`nothing sticks out sideways (${name})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const hash of ['', 'larkspur-pov', 'larkspur-pov/case', 'devops-basics/flow']) {
      await open(page, 'en', hash);
      await page.waitForTimeout(200);
      expect(await overflowX(page), `#${hash}`).toBeLessThanOrEqual(0);
    }
  });
}

test('the active chapter pill stays in view on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, 'en', 'larkspur-pov/next');
  const pill = page.locator('.story-nav a.is-active');
  await expect(pill).toContainText('Next steps');
  await expect.poll(() => pill.evaluate((element) => element.getBoundingClientRect().right <= innerWidth)).toBe(true);
});

test('with reduced motion everything is visible at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'en', 'devops-basics');
  await expect(page.locator('.story-hero-title')).toBeVisible();
  const opacity = await page
    .locator('.reveal')
    .first()
    .evaluate((element) => getComputedStyle(element).opacity);
  expect(opacity).toBe('1');
});
