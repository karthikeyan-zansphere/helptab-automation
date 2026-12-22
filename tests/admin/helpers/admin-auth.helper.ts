import type { Page } from '@playwright/test';
import { helptabEnv, requireEnvValue } from '../../../src/helptab/config/env.config.js';
import { HelpTabAdminLoginPage, HelpTabDashboardPage } from '../../../src/helptab/pages/admin/index.js';

/**
 * Ensures the Admin Panel session is authenticated and waits for Operations Overview.
 * When `HELPTAB_USE_MOCK=false` and a worker `storageState` is already loaded,
 * navigates directly to `/` without hitting `POST /auth/admin/login` again.
 */
export async function loginAsAdmin(page: Page): Promise<HelpTabDashboardPage> {
  const dashboard = new HelpTabDashboardPage(page);

  if (!helptabEnv.useMock) {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const alreadyLoggedIn = await dashboard.heading
      .waitFor({ state: 'visible', timeout: 5_000 })
      .then(() => true)
      .catch(() => false);
    if (alreadyLoggedIn) {
      return dashboard;
    }
  }

  const username = requireEnvValue(helptabEnv.adminUsername, 'HELPTAB_ADMIN_USERNAME');
  const password = requireEnvValue(helptabEnv.adminPassword, 'HELPTAB_ADMIN_PASSWORD');

  const loginPage = new HelpTabAdminLoginPage(page);
  await loginPage.open();
  await loginPage.login(username, password);

  await dashboard.waitForVisible(dashboard.heading, 30_000);
  return dashboard;
}
