import { test as base, expect, type Page } from '@playwright/test';

/** Every test fails on an uncaught error or a console error in the page. */
export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      await use(errors);
      expect(errors, 'errors in the page').toEqual([]);
    },
    { auto: true }
  ]
});

export { expect };

/** Opens the app; relative to the dev server or the export file. `query` adds e.g. "print". */
export const open = (page: Page, lang: 'en' | 'de', hash = '', query = '') =>
  page.goto(`?lang=${lang}${query ? `&${query}` : ''}${hash ? `#${hash}` : ''}`);

/** Distance of a section's top from the top of the window. */
export const topOf = (page: Page, id: string) =>
  page.evaluate((id) => document.getElementById(id)!.getBoundingClientRect().top, id);

/** Reveal blocks in the window that have not faded in. */
export const hiddenReveals = (page: Page) =>
  page.evaluate(
    () =>
      [...document.querySelectorAll('.reveal')].filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top < innerHeight - 60 && rect.bottom > 60 && !element.classList.contains('is-in');
      }).length
  );

/** How far the page scrolls sideways - 0 when nothing sticks out. */
export const overflowX = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

/** Walks a story chapter by chapter through its navigation and checks that each one lands and reveals. */
export async function walkChapters(page: Page, chapters: string[]) {
  for (const [index, id] of chapters.entries()) {
    await page.locator('.story-nav a').nth(index).click();
    await expect.poll(() => topOf(page, id), { message: `#${id} at the top` }).toBeLessThan(200);
    await expect(page.locator('.story-nav a.is-active')).toContainText(String(index + 1));
    await expect.poll(() => hiddenReveals(page), { message: `#${id} fully revealed` }).toBe(0);
  }
}
