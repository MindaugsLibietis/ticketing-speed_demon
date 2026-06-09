import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // Running single-threaded during setup to keep debugging easy
  reporter: 'html',
  use: {
    baseURL: 'https://www.jrt.lv',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'e2e_chromium',

    },
  ],
});