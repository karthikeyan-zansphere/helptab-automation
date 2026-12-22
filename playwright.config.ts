import { defineConfig, devices } from '@playwright/test';
import { helptabEnv } from './src/helptab/config/env.config.js';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 1,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report/helptab', open: 'never' }],
    ['json', { outputFile: 'test-results/helptab-results.json' }],
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: {
      slowMo: Number(process.env.PW_SLOW_MO || 0),
    },
  },
  projects: [
    {
      name: 'helptab-api',
      testDir: './tests/api',
      use: {
        baseURL: helptabEnv.apiUrl,
      },
    },
    {
      name: 'helptab-admin-web',
      testDir: './tests/admin',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: helptabEnv.adminUrl,
      },
    },
    {
      name: 'helptab-customer-android',
      testDir: './tests/customer',
      timeout: 120_000,
    },
    {
      name: 'helptab-technician-android',
      testDir: './tests/technician',
      timeout: 120_000,
    },
    {
      name: 'helptab-e2e',
      testDir: './tests/e2e',
      timeout: 180_000,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: helptabEnv.adminUrl,
      },
    },
  ],
});
