import type { Page } from '@playwright/test';
import { helptabEnv, requireEnvValue } from '../../../src/helptab/config/env.config.js';
import { HelpTabAdminLoginPage, HelpTabDashboardPage } from '../../../src/helptab/pages/admin/index.js';

/**
 * Logs into the HelpTab Admin Panel using configured test credentials
 * and waits for the Operations Overview dashboard to become visible.
 */
export async function loginAsAdmin(page: Page): Promise<HelpTabDashboardPage> {
  const username = requireEnvValue(helptabEnv.adminUsername, 'HELPTAB_ADMIN_USERNAME');
  const password = requireEnvValue(helptabEnv.adminPassword, 'HELPTAB_ADMIN_PASSWORD');

  const loginPage = new HelpTabAdminLoginPage(page);
  await loginPage.open();
  await loginPage.login(username, password);

  const dashboard = new HelpTabDashboardPage(page);
  await dashboard.waitForVisible(dashboard.heading, 20_000);
  return dashboard;
}
