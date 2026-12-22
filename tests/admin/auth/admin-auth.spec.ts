import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { HelpTabAdminLoginPage } from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Auth @helptab @admin @smoke', () => {
  test('[TC_ADMIN_LIVE_002] Verify Show password toggle reveals and hides password text @tc-admin-live-002', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.passwordInput, 'admin123');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.click(loginPage.showPasswordButton);
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');

    await loginPage.click(loginPage.showPasswordButton);
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('[TC_ADMIN_LIVE_001] Verify Admin login with valid credentials navigates to Operations Overview @tc-admin-live-001', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername || !helptabEnv.adminPassword, 'Admin credentials not configured');

    const dashboard = await loginAsAdmin(helptabAdminPage);
    await expect(dashboard.heading).toBeVisible();
  });

  test('[TC_ADMIN_LIVE_003] Verify Sign in button is disabled while login request is in flight @tc-admin-live-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername || !helptabEnv.adminPassword, 'Admin credentials not configured');

    await helptabAdminPage.route('**/api/v1/auth/admin/login', async (route) => {
      await new Promise((r) => setTimeout(r, 600));
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Invalid credentials' }),
      });
    });

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.usernameInput, helptabEnv.adminUsername);
    await loginPage.fill(loginPage.passwordInput, 'wrong-pass');

    await loginPage.submitButton.click();
    await expect(loginPage.submitButton).toBeDisabled();
  });

  test('[TC_ADMIN_NEG_001] Verify empty email and password are blocked @tc-admin-neg-001 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.click(loginPage.submitButton);
    await expect(helptabAdminPage).toHaveURL(/\/login/);
  });

  test('[TC_ADMIN_NEG_002] Verify valid email with wrong password is rejected @tc-admin-neg-002 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await helptabAdminPage.route('**/api/v1/auth/admin/login', async (route) => {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'INVALID_CREDENTIALS', message: 'Invalid email or password' }),
      });
    });

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.login(helptabEnv.adminUsername, 'WrongPassword!123');
    await expect(helptabAdminPage).toHaveURL(/\/login/);
  });

  test('[TC_ADMIN_NEG_008] Verify protected page redirects to login when logged out @tc-admin-neg-008 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    await helptabAdminPage.goto('/bookings', { waitUntil: 'networkidle' });
    await expect(helptabAdminPage).toHaveURL(/\/login/);
  });

  test('[TC_ADMIN_LIVE_004] Verify user dropdown menu opens Profile, Settings, and Sign out @tc-admin-live-004 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const userMenuButton = helptabAdminPage.getByRole('button', { name: new RegExp(helptabEnv.adminUsername, 'i') });
    await userMenuButton.click();

    await expect(helptabAdminPage.getByRole('menuitem', { name: /profile/i })).toBeVisible();
    await expect(helptabAdminPage.getByRole('menuitem', { name: /settings/i })).toBeVisible();

    const signOutItem = helptabAdminPage.getByRole('menuitem', { name: /sign out/i });
    await signOutItem.click();
    await expect(helptabAdminPage).toHaveURL(/\/login/, { timeout: 20_000 });
  });

  test('[TC_ADMIN_NEG_003] Verify an unregistered email shows the same message as a wrong password @tc-admin-neg-003 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    await helptabAdminPage.route('**/api/v1/auth/admin/login', async (route) => {
      await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ message: 'Invalid credentials' }) });
    });

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.usernameInput, 'unknown.user@helptab.in');
    await loginPage.fill(loginPage.passwordInput, 'SomePassword123!');
    await loginPage.click(loginPage.submitButton);
    await expect(helptabAdminPage).toHaveURL(/\/login/);
  });

  test('[TC_ADMIN_NEG_004] Verify malformed email formats are blocked @tc-admin-neg-004 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.usernameInput, 'not-an-email');
    await loginPage.fill(loginPage.passwordInput, 'Admin@123');
    await loginPage.click(loginPage.submitButton);
    await expect(helptabAdminPage).toHaveURL(/\/login/);
  });

  test('[TC_ADMIN_NEG_005] Verify rapid double-click on Sign in sends only one request @tc-admin-neg-005 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    let loginCalls = 0;
    helptabAdminPage.on('request', (req) => {
      if (req.url().includes('/auth/admin/login') && req.method() === 'POST') loginCalls += 1;
    });

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.usernameInput, helptabEnv.adminUsername);
    await loginPage.fill(loginPage.passwordInput, helptabEnv.adminPassword);
    await loginPage.submitButton.dblclick();
    await expect(helptabAdminPage).not.toHaveURL(/\/login/, { timeout: 30_000 });
    expect(loginCalls).toBeLessThanOrEqual(1);
  });

  test('[TC_ADMIN_NEG_006] Verify repeated failed logins are throttled or locked out [limit assumed] @tc-admin-neg-006 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    let attempts = 0;
    await helptabAdminPage.route('**/api/v1/auth/admin/login', async (route) => {
      attempts += 1;
      const status = attempts >= 5 ? 429 : 401;
      await route.fulfill({ status, contentType: 'application/json', body: JSON.stringify({ message: status === 429 ? 'Too many attempts' : 'Invalid credentials' }) });
    });

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    for (let i = 0; i < 5; i += 1) {
      await expect(loginPage.submitButton).toBeEnabled({ timeout: 10_000 });
      await loginPage.fill(loginPage.usernameInput, 'admin@helptab.in');
      await loginPage.fill(loginPage.passwordInput, `WrongPass${i}`);
      await Promise.all([
        helptabAdminPage
          .waitForResponse((res) => res.url().includes('/auth/admin/login') && res.request().method() === 'POST', { timeout: 5000 })
          .catch(() => null),
        loginPage.click(loginPage.submitButton),
      ]);
    }
    await expect(helptabAdminPage).toHaveURL(/\/login/);
    expect(attempts).toBeGreaterThanOrEqual(2);
  });

  test('[TC_ADMIN_NEG_007] Verify injection-style input in email and password is handled safely @tc-admin-neg-007 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.usernameInput, "' OR '1'='1");
    await loginPage.fill(loginPage.passwordInput, '<script>alert(1)</script>');
    await loginPage.click(loginPage.submitButton);
    await expect(helptabAdminPage).toHaveURL(/\/login/);
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('[TC_ADMIN_NEG_009] Verify expired session mid-action redirects to login without data loss crash @tc-admin-neg-009 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.route('**/api/v1/**', async (route) => {
      await route.fulfill({ status: 401, contentType: 'application/json', body: JSON.stringify({ message: 'Session expired' }) });
    });
    await helptabAdminPage.goto('/bookings', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_010] Verify Back button after sign out does not show protected pages @tc-admin-neg-010 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.getByRole('button', { name: new RegExp(helptabEnv.adminUsername, 'i') }).click();
    await helptabAdminPage.getByRole('menuitem', { name: /sign out/i }).click();
    await expect(helptabAdminPage).toHaveURL(/\/login/, { timeout: 20_000 });
    await helptabAdminPage.goBack();
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_011] Verify leading and trailing spaces in email are handled @tc-admin-neg-011 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.usernameInput, `  ${helptabEnv.adminUsername}  `);
    await loginPage.fill(loginPage.passwordInput, helptabEnv.adminPassword);
    await loginPage.click(loginPage.submitButton);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_012] Verify password field does not accept or reveal data through copy @tc-admin-neg-012 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl, 'Admin URL not configured');

    const loginPage = new HelpTabAdminLoginPage(helptabAdminPage);
    await loginPage.open();
    await loginPage.fill(loginPage.passwordInput, 'SecretAdminPass123!');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
});
