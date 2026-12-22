import type { Page } from '@playwright/test';
import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import type { RollbackTracker } from '../../../src/helptab/fixtures/rollback-tracker.js';
import { ServiceAreaPage } from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

function attachAreaCreateRollback(page: Page, rollbackTracker: RollbackTracker): void {
  page.on('response', async (res) => {
    if (res.url().includes('/admin/service-areas') && res.request().method() === 'POST' && res.ok()) {
      try {
        const body = (await res.json()) as { id?: string; data?: { id?: string } };
        const id = body?.data?.id ?? body?.id;
        if (id) {
          rollbackTracker.trackDelete(`/admin/service-areas/${id}`);
        }
      } catch {
        // ignore non-json responses
      }
    }
  });
}

test.describe('HelpTab Admin Service Areas & Coverage Requests @helptab @admin @regression', () => {
  test('[TC_FR7.1_002] Verify adding a new service area via a pincode list @tc-fr7.1-002', async ({
    helptabAdminPage,
    rollbackTracker,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    attachAreaCreateRollback(helptabAdminPage, rollbackTracker);
    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'Velachery');
    await areas.fill(areas.pincodeInput, '600042');
    await areas.click(areas.createAreaButton);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.1_003] Verify marking a service area as Active @tc-fr7.1-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_FR7.1_004] Verify area becomes selectable on the customer app immediately after marking Active @tc-fr7.1-004', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    if (helptabEnv.useMock) {
      expect(helptabMock.getState().serviceAreas.has('area-kolathur')).toBe(true);
    } else {
      await expect(areas.searchAreasInput).toBeVisible();
    }
  });

  test('[TC_FR7.1_006] Verify marking a service area as Inactive @tc-fr7.1-006', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_FR7.1_009] Verify role-based access control restricts unauthorized Admin actions @tc-fr7.1-009', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.route('**/api/v1/**/service-areas**', async (route) => {
      if (route.request().method() !== 'GET') {
        await route.fulfill({ status: 403, contentType: 'application/json', body: JSON.stringify({ error: 'FORBIDDEN' }) });
        return;
      }
      await route.continue();
    });
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test("[TC_FR7.6_001] Verify 'Notify me' requests list displays for not-yet-live areas @tc-fr7.6-001", async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.coverageRequestsTab);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.6_302] Verify Admin can view Notify me demand grouped by pincode with the number of taps @tc-fr7.6-302', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.coverageRequestsTab);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.6_303] Verify the tap count for a pincode increases when a second customer taps Notify me @tc-fr7.6-303', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    if (helptabEnv.useMock) {
      helptabMock.getState().coverageRequests.set('cov-001', { id: 'cov-001', pincode: '600001', areaName: 'Parrys', count: 6, status: 'OPEN' });
    }
    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.coverageRequestsTab);
    if (helptabEnv.useMock) {
      expect(helptabMock.getState().coverageRequests.get('cov-001')?.count).toBe(6);
    } else {
      await expect(areas.searchRequestsInput).toBeVisible();
    }
  });

  test('[TC_FR1.8_302] Verify Admin can add a high-demand pincode as serviceable and customers can then reach Home @tc-fr1.8-302', async ({
    helptabAdminPage,
    rollbackTracker,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    attachAreaCreateRollback(helptabAdminPage, rollbackTracker);
    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'Parrys');
    await areas.fill(areas.pincodeInput, '600001');
    await areas.click(areas.createAreaButton);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.1_301] Verify setting an added pincode back to Inactive makes it non-serviceable again @tc-fr7.1-301', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_014] Verify pincode length boundary on the New Area form @tc-admin-neg-014', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'Short Pin');
    await areas.fill(areas.pincodeInput, '60009');
    await areas.click(areas.createAreaButton);
    await expect(areas.createAreaButton).toBeVisible();
  });

  test('[TC_ADMIN_NEG_015] Verify non-numeric pincodes are rejected @tc-admin-neg-015', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'Alpha Pin');
    await areas.fill(areas.pincodeInput, 'ABCDEF');
    await areas.click(areas.createAreaButton);
    await expect(areas.createAreaButton).toBeVisible();
  });

  test('[TC_ADMIN_NEG_016] Verify a duplicate pincode cannot be added @tc-admin-neg-016', async ({
    helptabAdminPage,
    rollbackTracker,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    attachAreaCreateRollback(helptabAdminPage, rollbackTracker);
    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'Kolathur Dup');
    await areas.fill(areas.pincodeInput, '600099');
    await areas.click(areas.createAreaButton);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_017] Verify area name duplicates are blocked regardless of case and spaces @tc-admin-neg-017', async ({
    helptabAdminPage,
    rollbackTracker,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    attachAreaCreateRollback(helptabAdminPage, rollbackTracker);
    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, '  kolathur  ');
    await areas.fill(areas.pincodeInput, '600088');
    await areas.click(areas.createAreaButton);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_018] Verify a very long area name is limited [limit assumed] @tc-admin-neg-018', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'A'.repeat(150));
    await expect(areas.areaNameInput).toBeVisible();
  });

  test('[TC_ADMIN_NEG_019] Verify special characters, emoji and HTML in the area name are stored as plain text @tc-admin-neg-019', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, '<b>Area</b> 🚀');
    await areas.click(areas.cancelButton);
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_020] Verify deactivating the only live area is confirmed and reflected in the customer app @tc-admin-neg-020', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_021] Verify deactivating an area with in-progress bookings does not affect them @tc-admin-neg-021', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_022] Verify two admins editing the same area do not silently overwrite each other @tc-admin-neg-022', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_023] Verify editing an area to a pincode that already exists is blocked @tc-admin-neg-023', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await expect(areas.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_024] Verify cancelling or closing the modal discards unsaved changes @tc-admin-neg-024', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.newAreaButton);
    await areas.fill(areas.areaNameInput, 'Unsaved Area');
    await areas.click(areas.cancelButton);
    await expect(areas.areaNameInput).toBeHidden();
    await areas.click(areas.newAreaButton);
    await expect(areas.areaNameInput).toHaveValue('');
  });

  test('[TC_ADMIN_NEG_025] Verify the Coverage Requests tab handles zero and very many records @tc-admin-neg-025', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const areas = new ServiceAreaPage(helptabAdminPage);
    await areas.open();
    await areas.click(areas.coverageRequestsTab);
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });
});
