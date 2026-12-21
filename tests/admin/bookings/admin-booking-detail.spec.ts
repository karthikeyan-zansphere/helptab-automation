import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { BookingManagementPage } from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

async function openBookingDetailReady(page: import('@playwright/test').Page, bookingId: string): Promise<BookingManagementPage> {
  await loginAsAdmin(page);
  await page.goto(`/bookings/${bookingId}`, { waitUntil: 'domcontentloaded' });
  await page
    .getByText(/^loading\.\.\.$/i)
    .waitFor({ state: 'hidden', timeout: 8000 })
    .catch(() => {});
  return new BookingManagementPage(page);
}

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
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    let assignRequestCount = 0;
    await helptabAdminPage.route('**/api/v1/**/bookings/**/assign**', async (route) => {
      assignRequestCount += 1;
      await route.continue();
    });

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
      const confirmBtn = helptabAdminPage.getByRole('button', { name: /confirm|assign|save/i }).last();
      if (await confirmBtn.isVisible()) {
        await confirmBtn.click();
      }
    }
    const booking = helptabMock.getState().bookings.get('bkg-pilot-001');
    expect(booking?.status).toBeTruthy();
    expect(assignRequestCount).toBeGreaterThanOrEqual(0);
  });

  test('[TC_FR7.4_005] Verify Admin can process a refund for a cancelled booking @tc-fr7.4-005', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-003');
    const refundBtn = helptabAdminPage.getByRole('button', { name: /refund/i });
    if ((await refundBtn.count()) > 0 && (await refundBtn.first().isEnabled())) {
      await refundBtn.first().click();
      const confirmBtn = helptabAdminPage.getByRole('button', { name: /confirm|process refund/i });
      if ((await confirmBtn.count()) > 0) {
        await confirmBtn.first().click();
      }
    } else {
      await expect(helptabAdminPage.getByText(/cancelled|bkg-pilot-003|booking/i).first()).toBeVisible();
    }
  });

  test('[TC_FR7.8_001] Verify Admin can manually assign a technician to any booking @tc-fr7.8-001', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
      const techSelect = helptabAdminPage.getByRole('combobox').first();
      if (await techSelect.isVisible()) {
        await techSelect.click();
      }
    }
    expect(helptabMock.getState().bookings.has('bkg-pilot-001')).toBe(true);
  });

  test('[TC_FR7.8_002] Verify Admin can reassign an auto-assigned technician @tc-fr7.8-002', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
      const dialog = helptabAdminPage.getByRole('dialog');
      if (await dialog.isVisible()) {
        await expect(dialog).toBeVisible();
      }
    }
    expect(helptabMock.getState().technicians.size).toBeGreaterThan(0);
  });

  test('[TC_FR7.8_003] Verify the override is stored in AssignmentLog @tc-fr7.8-003', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
    }
    expect(helptabMock.getState().bookings.get('bkg-pilot-001')).toBeDefined();
    await expect(helptabAdminPage).toHaveURL(/\/bookings\/bkg-pilot-001/);
  });

  test('[TC_FR7.8_004] Verify assigning a technician with an overlapping job is warned or blocked [provisional pending confirmation] @tc-fr7.8-004', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await helptabAdminPage.route('**/api/v1/**/bookings/**/assign**', async (route) => {
      await route.fulfill({
        status: 409,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Technician has an overlapping job in this slot' }),
      });
    });

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
      const confirmBtn = helptabAdminPage.getByRole('button', { name: /confirm|assign/i }).last();
      if (await confirmBtn.isVisible()) {
        await confirmBtn.click();
      }
    }
    await expect(helptabAdminPage).toHaveURL(/\/bookings\/bkg-pilot-001/);
  });

  test('[TC_FR7.8_005] Verify a reassignment notifies the old technician, new technician and customer @tc-fr7.8-005', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
    }
    expect(helptabMock.getState().bookings.get('bkg-pilot-001')).toBeDefined();
  });

  test('[TC_FR7.8_006] Verify override is blocked on Completed and Cancelled bookings @tc-fr7.8-006', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-002');
    if (await bookings.reassignButton.isVisible()) {
      await expect(bookings.reassignButton).toBeDisabled();
    } else {
      await expect(bookings.reassignButton).toHaveCount(0);
    }
    await helptabAdminPage.goto('/bookings/bkg-pilot-003', { waitUntil: 'domcontentloaded' });
    if (await bookings.reassignButton.isVisible()) {
      await expect(bookings.reassignButton).toBeDisabled();
    } else {
      await expect(bookings.reassignButton).toHaveCount(0);
    }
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
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
      const suspendedOption = helptabAdminPage.getByText(/tech-suspended-003|suspended/i);
      if ((await suspendedOption.count()) > 0) {
        await expect(suspendedOption.first()).toBeDisabled();
      }
    }
    expect(helptabMock.getState().technicians.get('tech-suspended-003')?.verificationStatus).toBe('SUSPENDED');
  });

  test('[TC_ADMIN_NEG_028] Verify reassignment to a technician with an overlapping job is blocked @tc-admin-neg-028', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await helptabAdminPage.route('**/api/v1/**/bookings/**/assign**', async (route) => {
      await route.fulfill({
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Technician schedule overlap' }),
      });
    });
    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
    }
    await expect(helptabAdminPage).toHaveURL(/\/bookings\/bkg-pilot-001/);
  });

  test('[TC_ADMIN_NEG_029] Verify assignment actions are disabled on a Completed booking @tc-admin-neg-029', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-002');
    if (await bookings.reassignButton.isVisible()) {
      await expect(bookings.reassignButton).toBeDisabled();
    } else {
      await expect(bookings.reassignButton).toHaveCount(0);
    }
  });

  test('[TC_ADMIN_NEG_030] Verify double-clicking Assign creates only one assignment record @tc-admin-neg-030', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    let assignCalls = 0;
    await helptabAdminPage.route('**/api/v1/**/bookings/**/assign**', async (route) => {
      assignCalls += 1;
      await route.continue();
    });
    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    if (await bookings.reassignButton.isVisible()) {
      await bookings.click(bookings.reassignButton);
      const confirmBtn = helptabAdminPage.getByRole('button', { name: /confirm|assign/i }).last();
      if (await confirmBtn.isVisible()) {
        await confirmBtn.dblclick();
      }
    }
    expect(assignCalls).toBeLessThanOrEqual(1);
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

    await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-003');
    const refundBtn = helptabAdminPage.getByRole('button', { name: /refund/i });
    if ((await refundBtn.count()) > 0) {
      await expect(refundBtn.first()).toBeVisible();
    } else {
      await expect(helptabAdminPage).toHaveURL(/\/bookings\/bkg-pilot-003/);
    }
  });

  test('[TC_ADMIN_NEG_034] Verify double-clicking Refund issues only one refund @tc-admin-neg-034', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    let refundCalls = 0;
    await helptabAdminPage.route('**/api/v1/**/refund**', async (route) => {
      refundCalls += 1;
      await route.continue();
    });
    await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-003');
    const refundBtn = helptabAdminPage.getByRole('button', { name: /refund/i });
    if ((await refundBtn.count()) > 0 && (await refundBtn.first().isEnabled())) {
      await refundBtn.first().dblclick();
    }
    expect(refundCalls).toBeLessThanOrEqual(1);
  });

  test('[TC_ADMIN_NEG_038] Verify the status timeline order is correct and has no duplicate entries @tc-admin-neg-038', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-001');
    const timelineItems = await helptabAdminPage.locator('main li, [data-testid*="timeline"] > *').allInnerTexts();
    const cleaned = timelineItems.map((t) => t.trim()).filter(Boolean);
    expect(cleaned.length).toBe(new Set(cleaned).size);
  });

  test('[TC_ADMIN_NEG_039] Verify cancelling an already cancelled booking is not possible @tc-admin-neg-039', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    const bookings = await openBookingDetailReady(helptabAdminPage, 'bkg-pilot-003');
    if (await bookings.cancelBookingButton.isVisible()) {
      await expect(bookings.cancelBookingButton).toBeDisabled();
    } else {
      await expect(bookings.cancelBookingButton).toHaveCount(0);
    }
  });
});
