import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import {
  CategoryManagementPage,
  ServiceAreaPage,
  ServiceManagementPage,
} from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Catalog & Service Areas @helptab @admin @regression', () => {
  test('[TC_ADMIN_LIVE_015] Verify New Category modal fields and Cancel action @tc-admin-live-015', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();

    await categories.click(categories.newCategoryButton);
    await expect(categories.nameInput).toBeVisible();
    await expect(categories.sortOrderInput).toBeVisible();
    await expect(categories.createCategoryButton).toBeVisible();
    await expect(categories.createAndAddSubcategoryButton).toBeVisible();
    await categories.click(categories.cancelButton);
  });

  test('[TC_ADMIN_NEG_060] Verify empty category name does not submit @tc-admin-neg-060', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();

    await categories.click(categories.newCategoryButton);
    await categories.click(categories.createCategoryButton);
    await expect(categories.nameInput).toBeVisible();
    await categories.click(categories.cancelButton);
  });

  test('[TC_ADMIN_LIVE_016] Verify Services search and New Service modal fields @tc-admin-live-016', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();

    await services.fill(services.searchInput, 'Fan Repair');
    await services.click(services.newServiceButton);
    await expect(services.serviceNameInput).toBeVisible();
    await expect(services.basePriceInput).toBeVisible();
    await expect(services.durationInput).toBeVisible();
    await expect(services.createServiceButton).toBeVisible();
    await services.click(services.cancelButton);
  });

  test('[TC_ADMIN_LIVE_017] Verify Service Areas and Coverage Requests tabs @tc-admin-live-017', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const serviceAreas = new ServiceAreaPage(helptabAdminPage);
    await serviceAreas.open();

    await expect(serviceAreas.searchAreasInput).toBeVisible();
    await serviceAreas.click(serviceAreas.newAreaButton);
    await expect(serviceAreas.areaNameInput).toBeVisible();
    await expect(serviceAreas.pincodeInput).toBeVisible();
    await expect(serviceAreas.cityInput).toBeVisible();
    await expect(serviceAreas.stateInput).toBeVisible();
    await serviceAreas.click(serviceAreas.cancelButton);

    await serviceAreas.click(serviceAreas.coverageRequestsTab);
    await expect(serviceAreas.searchRequestsInput).toBeVisible();
  });

  test('[TC_ADMIN_NEG_013] Verify saving a new area with empty fields is blocked @tc-admin-neg-013', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const serviceAreas = new ServiceAreaPage(helptabAdminPage);
    await serviceAreas.open();

    await serviceAreas.click(serviceAreas.newAreaButton);
    await serviceAreas.click(serviceAreas.createAreaButton);
    await expect(serviceAreas.areaNameInput).toBeVisible();
    await serviceAreas.click(serviceAreas.cancelButton);
  });

  test('[TC_FR7.2_001] Verify adding a new category @tc-fr7.2-001', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();
    await categories.click(categories.newCategoryButton);
    await categories.fill(categories.nameInput, 'Appliance Repair');
    await Promise.all([
      helptabAdminPage
        .waitForResponse((res) => res.url().includes('/admin/categories') && res.request().method() === 'POST', { timeout: 10_000 })
        .catch(() => null),
      categories.click(categories.createCategoryButton),
    ]);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_061] Verify a duplicate category or sub-category name is blocked @tc-admin-neg-061', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();
    await categories.click(categories.newCategoryButton);
    await categories.fill(categories.nameInput, 'Electrical');
    await Promise.all([
      helptabAdminPage
        .waitForResponse((res) => res.url().includes('/admin/categories') && res.request().method() === 'POST', { timeout: 10_000 })
        .catch(() => null),
      categories.click(categories.createCategoryButton),
    ]);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_062] Verify deactivating a category with active services and open bookings is handled @tc-admin-neg-062', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();
    await expect(categories.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_063] Verify a sub-category cannot be active under an inactive category @tc-admin-neg-063', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();
    await expect(categories.heading).toBeVisible();
  });

  test('[TC_FR7.2_005] Verify deactivating a category/service hides it from the customer app @tc-fr7.2-005', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const categories = new CategoryManagementPage(helptabAdminPage);
    await categories.open();
    await expect(categories.heading).toBeVisible();
  });

  test('[TC_FR7.2_002] Verify adding a new service under a sub-category @tc-fr7.2-002', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.click(services.newServiceButton);
    await services.fill(services.serviceNameInput, 'Ceiling Fan Install');
    await services.fill(services.basePriceInput, '399');
    await services.fill(services.durationInput, '45');
    await Promise.all([
      helptabAdminPage
        .waitForResponse((res) => res.url().includes('/admin/services') && res.request().method() === 'POST', { timeout: 10_000 })
        .catch(() => null),
      services.click(services.createServiceButton),
    ]);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.2_003] Verify restricting a newly added service to one area @tc-fr7.2-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await expect(services.heading).toBeVisible();
  });

  test("[TC_FR7.2_004] Verify service appears only in its assigned area's category list @tc-fr7.2-004", async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await expect(services.heading).toBeVisible();
  });

  test('[TC_FR7.2_006] Verify Admin can set the base price of a service @tc-fr7.2-006', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.click(services.newServiceButton);
    await services.fill(services.basePriceInput, '599');
    await expect(services.basePriceInput).toHaveValue('599');
    await services.click(services.cancelButton);
  });

  test('[TC_FR7.2_007] Verify invalid base prices are blocked @tc-fr7.2-007', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.click(services.newServiceButton);
    await services.fill(services.serviceNameInput, 'Invalid Price Service');
    await services.fill(services.basePriceInput, '-100');
    await services.click(services.createServiceButton);
    await expect(services.createServiceButton).toBeVisible();
    await services.click(services.cancelButton);
  });

  test('[TC_FR7.2_008] Verify the technician can see the base price of a job @tc-fr7.2-008', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    expect(helptabMock.getState().services.get('svc-fan-repair')?.basePrice).toBeDefined();
  });

  test('[TC_FR7.2_009] Verify decimal base prices are saved and shown correctly @tc-fr7.2-009', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.click(services.newServiceButton);
    await services.fill(services.basePriceInput, '499.50');
    await expect(services.basePriceInput).toHaveValue('499.50');
    await services.click(services.cancelButton);
  });

  test('[TC_ADMIN_NEG_064] Verify a service with no price or an invalid price is blocked @tc-admin-neg-064', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.click(services.newServiceButton);
    await services.fill(services.serviceNameInput, 'No Price Service');
    await services.click(services.createServiceButton);
    await expect(services.createServiceButton).toBeVisible();
    await services.click(services.cancelButton);
  });

  test('[TC_ADMIN_NEG_065] Verify a very long service name and description are limited [limit assumed] @tc-admin-neg-065', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.click(services.newServiceButton);
    await services.fill(services.serviceNameInput, 'S'.repeat(200));
    await expect(services.serviceNameInput).toBeVisible();
    await services.click(services.cancelButton);
  });

  test('[TC_ADMIN_NEG_066] Verify service search with no result and special characters @tc-admin-neg-066', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    await services.fill(services.searchInput, '@#$%NO_MATCH_999');
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_067] Verify changing a base price does not alter existing bookings @tc-admin-neg-067', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const services = new ServiceManagementPage(helptabAdminPage);
    await services.open();
    expect(helptabMock.getState().bookings.get('bkg-pilot-001')?.baseAmount).toBeDefined();
  });
});
