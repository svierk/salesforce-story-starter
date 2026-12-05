import { quiz } from '../src/stories/devops-basics/content';
import { roadmap, situation } from '../src/stories/larkspur-pov/content';
import { expect, open, test } from './fixtures';

// ?print renders what the PDF shows: every component in its final state.

test('print mode shows the final state of every component', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov', 'print');
  await expect(page.locator('.reveal:not(.is-in)')).toHaveCount(0);
  await expect(page.locator('.stat .count').nth(1)).toHaveText(String(situation.figures[1].value));
  await expect(page.locator('#roadmap .steps-detail')).toHaveCount(roadmap.steps.length);
});

test('print mode lists every quiz question with its answer', async ({ page }) => {
  await open(page, 'en', 'devops-basics', 'print');
  await expect(page.locator('.quiz-print > li')).toHaveCount(quiz.questions.length);
  await expect(page.locator('.quiz-print .is-right')).toHaveCount(quiz.questions.length);
  await expect(page.locator('.compare-print-row')).toHaveCount(4);
});

test('the print layout drops navigation and motion', async ({ page }) => {
  await open(page, 'en', 'larkspur-pov', 'print');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.header')).toBeHidden();
  await expect(page.locator('.story-nav')).toBeHidden();
  await expect(page.locator('.network')).toBeHidden();
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).toBe('rgb(255, 255, 255)');
});
