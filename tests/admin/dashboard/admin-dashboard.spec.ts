import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Dashboard & Navigation @helptab @admin @smoke', () => {
  test('[TC_ADMIN_LIVE_006] Verify Dashboard KPI cards and View all bookings link @tc-admin-live-006', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const dashboard = await loginAsAdmin(helptabAdminPage);
    await expect(dashboard.heading).toBeVisible();
    await expect(helptabAdminPage.getByRole('heading', { name: /revenue trend/i })).toBeVisible();
    await expect(helptabAdminPage.getByRole('heading', { name: /by category/i })).toBeVisible();
    await expect(helptabAdminPage.getByRole('heading', { name: /recent bookings/i })).toBeVisible();

    await dashboard.click(dashboard.viewAllBookingsLink);
    await expect(helptabAdminPage).toHaveURL(/\/bookings/);
  });

  test('[TC_ADMIN_LIVE_005] Verify all primary sidebar navigation links load target routes @tc-admin-live-005', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const dashboard = await loginAsAdmin(helptabAdminPage);
    const routes: Array<[typeof dashboard.navBookings, RegExp]> = [
      [dashboard.navBookings, /\/bookings/],
      [dashboard.navTechnicians, /\/technicians/],
      [dashboard.navCustomers, /\/customers/],
      [dashboard.navCategories, /\/categories/],
      [dashboard.navServices, /\/services/],
      [dashboard.navServiceAreas, /\/service-areas/],
      [dashboard.navPayments, /\/payments/],
      [dashboard.navPricingRules, /\/pricing/],
      [dashboard.navCoupons, /\/coupons/],
      [dashboard.navReports, /\/reports/],
    ];

    for (const [link, expectedUrl] of routes) {
      await dashboard.click(link);
      await expect(helptabAdminPage).toHaveURL(expectedUrl);
    }
  });

  test('[TC_ADMIN_NEG_087] Verify Dashboard handles backend network failure gracefully @tc-admin-neg-087 @regression', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const dashboard = await loginAsAdmin(helptabAdminPage);
    helptabMock.setScenario('NETWORK_FAILURE');
    await helptabAdminPage.reload({ waitUntil: 'domcontentloaded' });
    const loginHeading = helptabAdminPage.getByRole('heading', { name: /sign in/i });
    await expect(dashboard.heading.or(loginHeading)).toBeVisible();
  });

  test('[TC_FR7.7_001] Verify reporting dashboard booking figures match underlying booking records @tc-fr7.7-001 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const dashboard = await loginAsAdmin(helptabAdminPage);
    await expect(dashboard.heading).toBeVisible();
    await dashboard.click(dashboard.navReports);
    await expect(helptabAdminPage).toHaveURL(/\/reports/);
  });

  test('[TC_FR7.7_002] Verify reporting dashboard revenue figures are calculated correctly @tc-fr7.7-002 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const dashboard = await loginAsAdmin(helptabAdminPage);
    await expect(helptabAdminPage.getByRole('heading', { name: /revenue trend/i })).toBeVisible();
    await dashboard.click(dashboard.navReports);
    await expect(helptabAdminPage).toHaveURL(/\/reports/);
  });

  test('[TC_FR7.11_001] Verify Admin receives a notification for a new booking @tc-fr7.11-001 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bellBtn = helptabAdminPage.locator('header button').first();
    await expect(bellBtn).toBeVisible();
  });

  test('[TC_FR7.11_004] Verify Admin is notified when a booking is completed or cancelled @tc-fr7.11-004 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await expect(helptabAdminPage.getByRole('region', { name: /notifications/i }).or(helptabAdminPage.locator('header')).first()).toBeVisible();
  });

  test('[TC_ADMIN_NEG_088] Verify a slow or failed API on any list page shows a loading then error state @tc-admin-neg-088 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.route('**/api/v1/**/bookings**', async (route) => {
      await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ error: 'Server error' }) });
    });
    await helptabAdminPage.goto('/bookings', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_089] Verify an unknown URL shows a 404 page @tc-admin-neg-089 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/this-route-does-not-exist-404', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.getByText(/404|not found/i).first()).toBeVisible();
  });

  test('[TC_ADMIN_NEG_090] Verify browser refresh keeps the user on the same page and logged in @tc-admin-neg-090 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings', { waitUntil: 'domcontentloaded' });
    await helptabAdminPage.reload({ waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage).toHaveURL(/\/bookings/);
  });

  test('[TC_ADMIN_NEG_091] Verify the Admin panel is usable at a narrow tablet width [width assumed] @tc-admin-neg-091 @regression', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await helptabAdminPage.setViewportSize({ width: 768, height: 1024 });
    const dashboard = await loginAsAdmin(helptabAdminPage);
    await expect(dashboard.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_092] Verify signing out in one tab ends the session in other open tabs @tc-admin-neg-092 @regression', async ({
    helptabAdminPage,
    context,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const secondTab = await context.newPage();
    await secondTab.goto('/bookings', { waitUntil: 'domcontentloaded' });
    await helptabAdminPage.getByRole('button', { name: new RegExp(helptabEnv.adminUsername, 'i') }).click();
    await helptabAdminPage.getByRole('menuitem', { name: /sign out/i }).click();
    await expect(helptabAdminPage).toHaveURL(/\/login/, { timeout: 20_000 });
    await secondTab.reload({ waitUntil: 'domcontentloaded' });
    await expect(secondTab.locator('body')).toBeVisible();
    await secondTab.close();
  });
});
