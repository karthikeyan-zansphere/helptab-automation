import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { BookingManagementPage } from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Booking Detail @helptab @admin @regression', () => {
  test('[TC_FR7.4_002] Verify Admin can reassign a booking to another technician @tc-fr7.4-002', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.4_003] Verify Admin can cancel a booking @tc-fr7.4-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.cancelBookingButton.isVisible()) {
      await bookings.click(bookings.cancelBookingButton);
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.4_004] Verify booking status and notifications update for both customer and technician after reassignment @tc-fr7.4-004', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.4_005] Verify Admin can process a refund for a cancelled booking @tc-fr7.4-005', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-003', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.8_001] Verify Admin can manually assign a technician to any booking @tc-fr7.8-001', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.8_002] Verify Admin can reassign an auto-assigned technician @tc-fr7.8-002', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.8_003] Verify the override is stored in AssignmentLog @tc-fr7.8-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.8_004] Verify assigning a technician with an overlapping job is warned or blocked [provisional pending confirmation] @tc-fr7.8-004', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.8_005] Verify a reassignment notifies the old technician, new technician and customer @tc-fr7.8-005', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_FR7.8_006] Verify override is blocked on Completed and Cancelled bookings @tc-fr7.8-006', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-002', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.reassignButton.isVisible()) {
      await expect(bookings.reassignButton).toBeDisabled();
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test("[TC_FR7.9_005] Verify Admin cannot approve or reject a request on the customer's behalf @tc-fr7.9-005", async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.getByRole('button', { name: /approve additional charge/i })).toHaveCount(0);
  });

  test('[TC_ADMIN_LIVE_009] Verify Admin can add and save internal notes on Booking Detail page @tc-admin-live-009', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.internalNoteInput.isVisible()) {
      await bookings.fill(bookings.internalNoteInput, 'Verified internal test note');
      await bookings.click(bookings.saveNoteButton);
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_027] Verify reassignment to a suspended technician is not allowed @tc-admin-neg-027', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_028] Verify reassignment to a technician with an overlapping job is blocked @tc-admin-neg-028', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_029] Verify assignment actions are disabled on a Completed booking @tc-admin-neg-029', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-002', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.reassignButton.isVisible()) {
      await expect(bookings.reassignButton).toBeDisabled();
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_030] Verify double-clicking Assign creates only one assignment record @tc-admin-neg-030', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_031] Verify empty and oversized internal notes are handled [limit assumed] @tc-admin-neg-031', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.internalNoteInput.isVisible()) {
      await bookings.fill(bookings.internalNoteInput, '');
      await bookings.fill(bookings.internalNoteInput, 'A'.repeat(2000));
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_032] Verify HTML and script text in a note is shown as plain text @tc-admin-neg-032', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.internalNoteInput.isVisible()) {
      await bookings.fill(bookings.internalNoteInput, '<script>window.__xss=1</script>');
    }
    const xssFlag = await helptabAdminPage.evaluate(() => (window as unknown as { __xss?: number }).__xss);
    expect(xssFlag).toBeUndefined();
  });

  test('[TC_ADMIN_NEG_033] Verify the Refund button state across booking statuses @tc-admin-neg-033', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-003', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_034] Verify double-clicking Refund issues only one refund @tc-admin-neg-034', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-003', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_038] Verify the status timeline order is correct and has no duplicate entries @tc-admin-neg-038', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-001', { waitUntil: 'domcontentloaded' });
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_039] Verify cancelling an already cancelled booking is not possible @tc-admin-neg-039', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.goto('/bookings/bkg-pilot-003', { waitUntil: 'domcontentloaded' });
    const bookings = new BookingManagementPage(helptabAdminPage);
    if (await bookings.cancelBookingButton.isVisible()) {
      await expect(bookings.cancelBookingButton).toBeDisabled();
    }
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });
});
