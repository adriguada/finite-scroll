const { test: base, chromium, expect } = require('@playwright/test');
const { createHash } = require('node:crypto');
const { existsSync } = require('node:fs');
const path = require('node:path');

const extensionPath = path.resolve(__dirname, '..');

const extensionId = createHash('sha256')
  .update(extensionPath)
  .digest('hex')
  .slice(0, 32)
  .replace(/./g, (digit) => String.fromCharCode(97 + parseInt(digit, 16)));

const systemChromium = '/usr/bin/chromium';
const browser = existsSync(systemChromium)
  ? { executablePath: systemChromium }
  : { channel: 'chromium' };

const test = base.extend({
  context: async ({}, use) => {
    const context = await chromium.launchPersistentContext('', {
      ...browser,
      args: [
        `--disable-extensions-except=${extensionPath}`,
        `--load-extension=${extensionPath}`,
      ],
    });
    await use(context);
    await context.close();
  },

  visit: async ({ context, page }, use) => {
    let html = '';
    await context.route(/^https?:/, (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><body>${html}</body>`,
      }),
    );
    await use(async (url, body = '') => {
      html = body;
      // 'commit' because the extension may redirect before the page loads.
      await page.goto(url, { waitUntil: 'commit' });
    });
  },

  setBlocking: async ({ context }, use) => {
    await use(async (site, enabled) => {
      const popup = await context.newPage();
      await popup.goto(`chrome-extension://${extensionId}/popup/popup.html`);

      const toggle = popup.locator(`#${site}-checkbox`);
      await expect(toggle).toBeChecked({ checked: !enabled });
      await toggle.click();

      await popup.reload();
      await expect(toggle).toBeChecked({ checked: enabled });
      await popup.close();
    });
  },
});

module.exports = { test, expect };
