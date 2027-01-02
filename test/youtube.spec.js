const { test, expect } = require('./fixtures');

const HOME = 'https://www.youtube.com/';
const SEARCH = 'https://www.youtube.com/results?search_query=cats';
const SHORT = 'https://www.youtube.com/shorts/abc';
const results = `
  <grid-shelf-view-model><a href="/shorts/abc">Short</a></grid-shelf-view-model>
  <ytd-video-renderer><a href="/watch?v=abc">Video</a></ytd-video-renderer>`;

test('blocks as soon as it is installed', async ({ page, visit }) => {
  await visit(SEARCH, results);

  await expect(page.getByText('Video')).toBeVisible();
  await expect(page.getByText('Short')).toBeHidden();
});

test('can be paused and resumed', async ({ page, visit, setBlocking }) => {
  await visit(SEARCH, results);
  await expect(page.getByText('Short')).toBeHidden();

  await setBlocking('youtube', false);
  await expect(page.getByText('Short')).toBeVisible();

  await page.reload();
  await expect(page.getByText('Short')).toBeVisible();

  await setBlocking('youtube', true);
  await expect(page.getByText('Short')).toBeHidden();
});

test('updates when navigating without a reload', async ({ page, visit }) => {
  await visit('https://www.youtube.com/watch?v=abc', results);
  await expect(page.getByText('Short')).toBeVisible();

  // YouTube changes the URL and then replaces part of the page.
  const navigate = (url) =>
    page.evaluate((to) => {
      history.pushState({}, '', to);
      document.body.append(document.createElement('div'));
    }, url);

  await navigate(SEARCH);
  await expect(page.getByText('Short')).toBeHidden();

  await navigate('/watch?v=abc');
  await expect(page.getByText('Short')).toBeVisible();
});

test('redirects Shorts to Home', async ({ page, visit }) => {
  await visit(SHORT);

  await expect(page).toHaveURL(HOME);
});

test('does not redirect Shorts while paused', async ({
  page,
  visit,
  setBlocking,
}) => {
  await setBlocking('youtube', false);
  await visit(SHORT);

  // Give a wrong redirect time to happen before checking that it did not.
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(SHORT);
});
