import { chapters } from '../src/stories/larkspur-pov/content';
import { expect, open, test, walkChapters } from './fixtures';

test('the chapter navigation reaches and reveals every chapter', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov');
  await walkChapters(
    page,
    chapters.map((chapter) => chapter.id)
  );
});

test('the figures count up and carry their source', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov/situation');
  await expect(page.locator('.stat .count').nth(1)).toHaveText('38');
  await expect(page.locator('.stat-source').first()).toHaveText('Fictitious client data');
  await expect(page.locator('#situation .disclaimer-fictitious')).toBeVisible();
});

test('the pain map dims the areas that are not selected', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov/situation');
  await page.locator('.map-filter button', { hasText: 'Tools' }).click();
  await expect(page.locator('.map-tile.is-dim')).toHaveCount(6);
  await page.locator('.map-filter button', { hasText: 'All' }).click();
  await expect(page.locator('.map-tile.is-dim')).toHaveCount(0);
});

test('the self-check moves to a higher band', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov/selfcheck');
  await expect(page.locator('.assess-result h4')).toHaveText('Foundation first');
  const rows = page.locator('.assess-row');
  for (let i = 0; i < 5; i++) await rows.nth(i).locator('button', { hasText: 'Established' }).click();
  await expect(page.locator('.assess-score')).toContainText('3');
  await expect(page.locator('.assess-result h4')).toHaveText('Ready for on-demand releases');
});

test('the business case adds up, lever by lever', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov/case');
  await expect(page.locator('.calc-total')).toHaveText('€29,640');
  await expect(page.locator('.calc-legend')).toContainText('€22,800');
  await expect(page.locator('.calc .disclaimer-illustrative')).toBeVisible();

  await page.locator('.calc-toggle', { hasText: 'Checks on every pull request' }).click();
  await expect(page.locator('.calc-total')).toHaveText('€26,904');
  await page.locator('.calc-toggle', { hasText: 'pipeline' }).click();
  await page.locator('.calc-toggle', { hasText: 'Delta' }).click();
  await expect(page.locator('.calc-total')).toHaveText('€9,576');
  await expect(page.locator('.calc-saved')).toContainText('68 %');

  await page.locator('input[name="releases"]').fill('12');
  await expect(page.locator('.calc-range', { hasText: 'Releases a year' }).locator('b')).toHaveText('12');
  await expect(page.locator('.calc-total')).toHaveText('€20,520');
});

test('the business case formats euros in German', async ({ page }) => {
  await open(page, 'de', 'larkspur-pov/case');
  await expect(page.locator('.calc-total')).toHaveText('29.640 €');
});

test('the roadmap opens every step', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov/roadmap');
  await expect(page.locator('#roadmap .steps-detail h4')).toHaveText('Foundation');
  await page.locator('#roadmap .steps-track button', { hasText: 'Release on demand' }).click();
  await expect(page.locator('#roadmap .steps-detail h4')).toHaveText('Release on demand');
  await expect(page.locator('#roadmap .steps-track li').first()).toHaveClass(/is-past/);
});

test('every source shows when it was checked', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov');
  const dates = page.locator('.story-sources .source-date');
  await expect(dates.first()).toContainText('accessed');
  expect(await dates.count()).toBe(await page.locator('.story-sources li').count());
});
