const { test, expect } = require('./fixtures');

const HOME = 'https://www.instagram.com/';
const nav = `
  <a href="/reels/">Reels</a>
  <a href="/direct/inbox/">Messages</a>`;

test('blocks as soon as it is installed', async ({ page, visit }) => {
  await visit(HOME, nav);

  await expect(page.getByText('Messages')).toBeVisible();
  await expect(page.getByText('Reels')).toBeHidden();
});

test('can be paused and resumed', async ({ page, visit, setBlocking }) => {
  await visit(HOME, nav);
  await expect(page.getByText('Reels')).toBeHidden();

  await setBlocking('instagram', false);
  await expect(page.getByText('Reels')).toBeVisible();

  await page.reload();
  await expect(page.getByText('Reels')).toBeVisible();

  await setBlocking('instagram', true);
  await expect(page.getByText('Reels')).toBeHidden();
});
