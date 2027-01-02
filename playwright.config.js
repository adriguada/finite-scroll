const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'test',
  timeout: 15_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
});
