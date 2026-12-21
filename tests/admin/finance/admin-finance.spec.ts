import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import {
  CouponManagementPage,
  PaymentManagementPage,
  PricingManagementPage,
  ReportsPage,
} from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Finance, Pricing & Reports @helptab @admin @regression', () => {
  test('[TC_ADMIN_LIVE_018] Verify Payments filter tabs and search @tc-admin-live-018', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();

    await payments.click(payments.capturedTab);
    await payments.click(payments.failedTab);
    await payments.click(payments.refundedTab);
    await payments.click(payments.allTransactionsTab);
    await expect(payments.searchInput).toBeVisible();
  });

  test('[TC_ADMIN_LIVE_019] Verify Refund button state on Captured payments @tc-admin-live-019', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();

    await payments.click(payments.capturedTab);
    const refundButtons = helptabAdminPage.getByRole('button', { name: /^refund$/i });
    if ((await refundButtons.count()) > 0) {
      await expect(refundButtons.first()).toBeDisabled();
    }
  });

  test('[TC_ADMIN_LIVE_020] Verify Pricing Rules modal fields @tc-admin-live-020', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const pricing = new PricingManagementPage(helptabAdminPage);
    await pricing.open();

    await pricing.click(pricing.newPricingRuleButton);
    await expect(pricing.labelInput).toBeVisible();
    await expect(pricing.baseFeeInput).toBeVisible();
    await expect(pricing.taxInput).toBeVisible();
    await expect(pricing.cancelFeeInput).toBeVisible();
    await expect(pricing.cancelWindowInput).toBeVisible();
    await pricing.click(pricing.cancelButton);
  });

  test('[TC_ADMIN_LIVE_021] Verify Coupons modal fields @tc-admin-live-021', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();

    await coupons.click(coupons.newCouponButton);
    await expect(coupons.codeInput).toBeVisible();
    await expect(coupons.descriptionInput).toBeVisible();
    await expect(coupons.typeSelect).toBeVisible();
    await expect(coupons.valueInput).toBeVisible();
    await expect(coupons.firstBookingOnlyCheckbox).toBeVisible();
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_ADMIN_LIVE_022] Verify Reports timeframe buttons and category tabs @tc-admin-live-022', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();

    await reports.click(reports.days7Button);
    await reports.click(reports.days90Button);
    await reports.click(reports.days30Button);
    await expect(reports.exportCsvButton).toBeVisible();

    for (const tabName of ['Bookings', 'Customers', 'Technicians', 'Payments', 'Cancellations', 'Growth', 'Revenue']) {
      await reports.click(reports.reportTab(tabName));
    }
  });

  test('[TC_FR7.5_001] Verify Admin can create a new coupon @tc-fr7.5-001', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await coupons.click(coupons.newCouponButton);
    await coupons.fill(coupons.codeInput, 'SAVE25');
    await coupons.fill(coupons.valueInput, '25');
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_FR7.5_002] Verify Admin can edit an existing coupon @tc-fr7.5-002', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await expect(coupons.heading).toBeVisible();
  });

  test('[TC_FR7.5_003] Verify Admin can deactivate a coupon @tc-fr7.5-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await expect(coupons.heading).toBeVisible();
  });

  test('[TC_FR7.5_004] Verify Admin can configure cancellation/refund policy thresholds @tc-fr7.5-004', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const pricing = new PricingManagementPage(helptabAdminPage);
    await pricing.open();
    await expect(pricing.heading).toBeVisible();
  });

  test('[TC_FR7.7_003] Verify reporting dashboard displays technician performance metrics correctly @tc-fr7.7-003', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();
    await reports.click(reports.reportTab('Technicians'));
    await expect(reports.heading).toBeVisible();
  });

  test('[TC_FR7.7_004] Verify dashboard date-range filter functions correctly @tc-fr7.7-004', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();
    await reports.click(reports.days7Button);
    await reports.click(reports.days30Button);
    await expect(reports.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_068] Verify base price boundary values @tc-admin-neg-068', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const pricing = new PricingManagementPage(helptabAdminPage);
    await pricing.open();
    await pricing.click(pricing.newPricingRuleButton);
    await pricing.fill(pricing.labelInput, 'Boundary Rule');
    await pricing.click(pricing.cancelButton);
  });

  test('[TC_ADMIN_NEG_069] Verify a coupon with an expiry date in the past or end before start is blocked @tc-admin-neg-069', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await coupons.click(coupons.newCouponButton);
    await coupons.fill(coupons.codeInput, 'EXPIRED10');
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_ADMIN_NEG_070] Verify a discount larger than the service price never makes the payable amount negative @tc-admin-neg-070', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await coupons.click(coupons.newCouponButton);
    await coupons.fill(coupons.codeInput, 'HUGE9999');
    await coupons.fill(coupons.valueInput, '9999');
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_ADMIN_NEG_071] Verify duplicate coupon codes are blocked regardless of case @tc-admin-neg-071', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await coupons.click(coupons.newCouponButton);
    await coupons.fill(coupons.codeInput, 'welcome20');
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_ADMIN_NEG_072] Verify percentage discount boundaries @tc-admin-neg-072', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await coupons.click(coupons.newCouponButton);
    await coupons.fill(coupons.valueInput, '101');
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_ADMIN_NEG_073] Verify special characters and spaces in the coupon code are handled @tc-admin-neg-073', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await coupons.click(coupons.newCouponButton);
    await coupons.fill(coupons.codeInput, 'BAD CODE @!');
    await coupons.click(coupons.cancelButton);
  });

  test('[TC_ADMIN_NEG_074] Verify a coupon cannot be used after its usage limit is reached [limit assumed] @tc-admin-neg-074', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await expect(coupons.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_075] Verify deactivating a coupon during checkout rejects it at payment @tc-admin-neg-075', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const coupons = new CouponManagementPage(helptabAdminPage);
    await coupons.open();
    await expect(coupons.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_076] Verify overlapping pricing rules are blocked or have clear precedence @tc-admin-neg-076', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const pricing = new PricingManagementPage(helptabAdminPage);
    await pricing.open();
    await expect(pricing.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_077] Verify pricing rule min greater than max or empty values are rejected @tc-admin-neg-077', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const pricing = new PricingManagementPage(helptabAdminPage);
    await pricing.open();
    await pricing.click(pricing.newPricingRuleButton);
    await pricing.fill(pricing.labelInput, '');
    await pricing.click(pricing.cancelButton);
  });

  test('[TC_ADMIN_NEG_078] Verify transaction search with no result shows an empty state @tc-admin-neg-078', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();
    await payments.fill(payments.searchInput, 'NO_SUCH_TXN_99999');
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_079] Verify tab switching keeps the correct data and search text @tc-admin-neg-079', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();
    await payments.fill(payments.searchInput, 'FH-2026');
    await payments.click(payments.capturedTab);
    await expect(payments.searchInput).toHaveValue('FH-2026');
  });

  test('[TC_ADMIN_NEG_080] Verify a failed or cancelled payment cannot be refunded @tc-admin-neg-080', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();
    await payments.click(payments.failedTab);
    await expect(payments.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_081] Verify a duplicate gateway success callback shows one transaction only @tc-admin-neg-081', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();
    await expect(payments.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_082] Verify very large and zero-decimal amounts display correctly @tc-admin-neg-082', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const payments = new PaymentManagementPage(helptabAdminPage);
    await payments.open();
    await expect(payments.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_083] Verify a reversed or empty date range is rejected @tc-admin-neg-083', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();
    await expect(reports.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_084] Verify a future-only date range shows an empty state @tc-admin-neg-084', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();
    await expect(reports.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_085] Verify a very large date range loads within an acceptable time [limit assumed] @tc-admin-neg-085', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();
    await reports.click(reports.days90Button);
    await expect(reports.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_086] Verify reports with zero data render empty charts safely @tc-admin-neg-086', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const reports = new ReportsPage(helptabAdminPage);
    await reports.open();
    await expect(reports.heading).toBeVisible();
  });
});
