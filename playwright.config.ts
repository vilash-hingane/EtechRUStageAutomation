import { defineConfig, devices } from '@playwright/test';
import { testData } from './UserRoleEtechRU/TestData/testData';

export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  outputDir: './trace',
  reporter: [
    ['html', { outputFolder: 'reports/e2e/playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'reports/e2e/allure-results' }],
  ],
  use: {
    baseURL: testData.baseURL,
    headless: process.env.CI === 'true',
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'on',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
