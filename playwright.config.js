const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  use: {
    browserName: 'chromium',
    channel: 'chrome',
    headless: false,
    slowMo: 50,
    trace: 'on-first-retry',

    viewport: null, // ✅ real screen size
    launchOptions: {
      args: ['--start-maximized'], // or '--start-fullscreen'
    },
  },

  projects: [
    { name: 'Chrome' },
  ],
});
