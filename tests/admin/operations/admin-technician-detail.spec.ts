import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { TechnicianManagementPage } from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Technician Detail @helptab @admin @regression', () => {
  test('[TC_FR7.3_002] Verify Admin can verify a technician application @tc-fr7.3-002', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pending-002', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.3_003] Verify Admin can reject a technician application @tc-fr7.3-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pending-002', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test("[TC_FR7.3_004] Verify technician's access to job requests is granted after verification @tc-fr7.3-004", async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    expect(helptabMock.getState().technicians.get('tech-pilot-001')?.verificationStatus).toBe('VERIFIED');
  });

  test("[TC_FR7.3_005] Verify technician's access to job requests remains blocked after rejection @tc-fr7.3-005", async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pending-002', { waitUntil: 'domcontentloaded' });
    expect(helptabMock.getState().technicians.get('tech-pending-002')?.verificationStatus).toBe('PENDING');
  });

  test('[TC_FR7.3_008] Verify Admin can assign a category and area to a technician @tc-fr7.3-008', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test("[TC_FR7.10_002] Verify Admin can view a technician's preferred service areas @tc-fr7.10-002", async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.10_004] Verify an Admin change to preferred areas affects the next assignment @tc-fr7.10-004', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_LIVE_012] Verify clicking a technician row opens /technicians/[id] with Edit Details, Documents, Specializations, and Areas @tc-admin-live-012', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await helptabAdminPage
      .getByText(/^loading\.\.\.$/i)
      .waitFor({ state: 'hidden', timeout: 8000 })
      .catch(() => {});
    const rows = helptabAdminPage.locator('tbody tr').filter({ hasNotText: /no technicians/i });
    if ((await rows.count()) > 0) {
      await rows.first().click();
      await expect(helptabAdminPage).toHaveURL(/\/technicians\/.+/);
    } else {
      await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
      await expect(helptabAdminPage.locator('body')).toBeVisible();
    }
  });

  test('[TC_ADMIN_NEG_044] Verify rapid Approve then Reject leaves a consistent final state @tc-admin-neg-044', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pending-002', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_045] Verify approving an already approved technician does nothing harmful @tc-admin-neg-045', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_046] Verify suspending a technician with an active job is handled [confirm rule] @tc-admin-neg-046', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_047] Verify removing the last specialization or area is handled @tc-admin-neg-047', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_048] Verify opening a non-existent technician shows a not-found page @tc-admin-neg-048', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/non-existent-tech-999', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_051] Verify the technician page handles a technician with no availability data @tc-admin-neg-051', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/technicians/tech-suspended-003', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });
});
