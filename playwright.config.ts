import { defineConfig, devices } from "@playwright/test";
import { env } from "./config/env.config";

export default defineConfig({
  testDir: "./tests",

  expect: {
    timeout: 10000,
  },

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 60000,

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    trace: "on-first-retry",
    screenshot: 'only-on-failure',
    headless: true,

    locale: 'en-US',
    timezoneId: 'UTC',
    viewport: { width: 1280, height: 720 },
  },

  projects: [
    {
      name: "setup",
      testMatch: /auth\.setup\.ts/,
      timeout: 60000
    },
    {
      name: "chromium",
      dependencies: ["setup"],
      use: {
        ...devices["Desktop Chrome"],
        storageState: ".auth/admin.json",
      },
    },
  ],
});
