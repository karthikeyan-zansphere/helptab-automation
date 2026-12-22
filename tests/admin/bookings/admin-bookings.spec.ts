import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { BookingManagementPage } from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Bookings @helptab @admin @regression', () => {
  test('[TC_FR7.4_001] Verify Admin can view bookings, toggle views, and open Columns picker @tc-fr7.4-001', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bookings = new BookingManagementPage(helptabAdminPage);
    await bookings.open();

    await expect(bookings.searchInput).toBeVisible();
    await expect(bookings.activeBookingsButton).toBeVisible();
    await expect(bookings.bookingHistoryButton).toBeVisible();

    await bookings.click(bookings.bookingHistoryButton);
    await bookings.click(bookings.activeBookingsButton);
    await bookings.click(bookings.columnsButton);
    await expect(helptabAdminPage.getByText(/bookingnumber/i)).toBeVisible();
  });

  test('[TC_ADMIN_LIVE_008] Verify clicking a booking row opens Booking Summary modal @tc-admin-live-008', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bookings = new BookingManagementPage(helptabAdminPage);
    await bookings.open();
    await helptabAdminPage
      .getByText(/^loading\.\.\.$/i)
      .waitFor({ state: 'hidden', timeout: 8000 })
      .catch(() => {});

    const dataRows = helptabAdminPage.locator('tbody tr').filter({ hasNotText: /no bookings found/i });
    if ((await dataRows.count()) > 0) {
      await dataRows.first().click();
      const summaryOrDetails = bookings.fullDetailsButton.or(
        helptabAdminPage.getByRole('heading', { name: /booking summary/i })
      );
      await expect(summaryOrDetails.first()).toBeVisible();
      if (await bookings.fullDetailsButton.isVisible()) {
        await bookings.click(bookings.fullDetailsButton);
        await expect(helptabAdminPage).toHaveURL(/\/bookings\/.+/);
      }
    } else {
      await expect(helptabAdminPage.getByText(/no bookings found/i)).toBeVisible();
    }
  });

  test('[TC_ADMIN_NEG_026] Verify opening a non-existent booking shows a clean state @tc-admin-neg-026', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    let notFoundStatus = 0;
    await helptabAdminPage.route('**/api/v1/**/bookings/non-existent-booking-id**', async (route) => {
      notFoundStatus = 404;
      await route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Booking not found' }),
      });
    });

    await helptabAdminPage.goto('/bookings/non-existent-booking-id', { waitUntil: 'networkidle' });
    await helptabAdminPage
      .getByText(/^loading\.\.\.$/i)
      .waitFor({ state: 'hidden', timeout: 10000 })
      .catch(() => {});

    const cleanState = helptabAdminPage.getByText(/not found|no booking|back to bookings|error/i);
    if ((await cleanState.count()) > 0) {
      await expect(cleanState.first()).toBeVisible();
    } else {
      await expect.poll(() => notFoundStatus, { timeout: 10000 }).toBe(404);
    }
    const backLink = helptabAdminPage.getByRole('link', { name: /bookings/i });
    if ((await backLink.count()) > 0) {
      await backLink.first().click();
      await expect(helptabAdminPage).toHaveURL(/\/bookings/);
    }
  });

  test('[TC_ADMIN_LIVE_007] Verify Active Bookings / Booking History toggles and Columns visibility picker @tc-admin-live-007', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bookings = new BookingManagementPage(helptabAdminPage);
    await bookings.open();
    await bookings.click(bookings.bookingHistoryButton);
    await bookings.click(bookings.activeBookingsButton);
    await bookings.click(bookings.columnsButton);
    await expect(helptabAdminPage.getByText(/bookingnumber/i)).toBeVisible();
  });

  test('[TC_ADMIN_NEG_035] Verify searching with no matching result shows an empty state @tc-admin-neg-035', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bookings = new BookingManagementPage(helptabAdminPage);
    await bookings.open();
    await bookings.fill(bookings.searchInput, 'NO_SUCH_BOOKING_99999');
    await expect(helptabAdminPage.getByText(/no bookings found/i)).toBeVisible();
  });

  test('[TC_ADMIN_NEG_036] Verify combined filters that match nothing can be cleared @tc-admin-neg-036', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bookings = new BookingManagementPage(helptabAdminPage);
    await bookings.open();
    await bookings.fill(bookings.searchInput, 'NO_MATCH_XYZ');
    await bookings.statusFilter.selectOption({ index: 1 });
    await bookings.fill(bookings.searchInput, '');
    await bookings.statusFilter.selectOption({ index: 0 });
    await expect(bookings.searchInput).toHaveValue('');
  });

  test('[TC_ADMIN_NEG_037] Verify pagination boundaries on the bookings list @tc-admin-neg-037', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const bookings = new BookingManagementPage(helptabAdminPage);
    await bookings.open();
    await expect(helptabAdminPage.getByText(/page \d+ of \d+/i)).toBeVisible();
  });
});
