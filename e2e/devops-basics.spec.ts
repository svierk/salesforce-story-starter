import { chapters, quiz } from '../src/stories/devops-basics/content';
import { expect, open, test, walkChapters } from './fixtures';

test('the chapter navigation reaches and reveals every chapter', async ({ page }) => {
  await open(page, 'en', 'devops-basics');
  await walkChapters(
    page,
    chapters.map((chapter) => chapter.id)
  );
});

test('the comparison switches examples and follows the slider', async ({ page }) => {
  await open(page, 'en', 'devops-basics/why');
  await expect(page.locator('.compare-after p')).toContainText('pull request');
  await page.locator('.compare-tabs button', { hasText: 'Taking a change back' }).click();
  await expect(page.locator('.compare-after p')).toContainText('Revert the commit');
  await expect(page.locator('.compare-note')).toContainText('rollback');

  await page.locator('.compare input').fill('95');
  await expect(page.locator('.compare-after')).toHaveCSS('opacity', '0');
  await expect(page.locator('.compare-before')).toHaveCSS('opacity', '1');
});

test('the five steps open one by one', async ({ page }) => {
  await open(page, 'en', 'devops-basics/flow');
  await expect(page.locator('#flow .steps-track li')).toHaveCount(5);
  await page.locator('#flow .steps-track button', { hasText: 'Pull request' }).click();
  await expect(page.locator('#flow .steps-detail')).toContainText('validation deploy');
});

test('the practice map filters by stage', async ({ page }) => {
  await open(page, 'en', 'devops-basics/flow');
  await page.locator('.map-filter button', { hasText: 'Checks' }).click();
  await expect(page.locator('.map-tile:not(.is-dim)')).toHaveCount(4);
});

test('the checklist keeps its ticks and celebrates the last one', async ({ page }) => {
  await open(page, 'en', 'devops-basics/try');
  const checks = page.locator('.check');
  await checks.nth(0).click();
  await checks.nth(3).click();
  await expect(page.locator('.checklist-count b')).toHaveText('2 / 6');

  await page.reload();
  await expect(page.locator('.checklist-count b')).toHaveText('2 / 6');
  await expect(checks.nth(3)).toHaveAttribute('aria-pressed', 'true');

  for (const i of [1, 2, 4, 5]) await checks.nth(i).click();
  await expect(page.locator('.checklist-count b')).toHaveText('6 / 6');
  await expect(page.locator('canvas.confetti')).toHaveCount(1);
});

test('the quiz counts right answers and starts again', async ({ page }) => {
  await open(page, 'en', 'devops-basics/quiz');
  for (const question of quiz.questions) {
    await page.locator('.quiz-option').nth(question.answer).click();
    await expect(page.locator('.quiz-option.is-right')).toHaveCount(1);
    await expect(page.locator('.quiz-why')).toBeVisible();
    await page.locator('.quiz-next').click();
  }
  await expect(page.locator('.quiz-score')).toContainText(`${quiz.questions.length}`);
  await expect(page.locator('.quiz-end')).toContainText('Perfect');
  await page.locator('.quiz-end .btn').click();
  await expect(page.locator('.quiz-count')).toHaveText(`1 / ${quiz.questions.length}`);
});

test('a wrong answer is marked and shows the right one', async ({ page }) => {
  await open(page, 'de', 'devops-basics/quiz');
  const first = quiz.questions[0];
  const wrong = first.answer === 0 ? 1 : 0;
  await page.locator('.quiz-option').nth(wrong).click();
  await expect(page.locator('.quiz-option.is-wrong')).toHaveCount(1);
  await expect(page.locator('.quiz-option').nth(first.answer)).toHaveClass(/is-right/);
});
