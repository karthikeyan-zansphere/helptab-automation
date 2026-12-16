import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import {
  BookingWorkflow,
  PaymentWorkflow,
} from '../../../src/helptab/workflows/index.js';

test.describe('HelpTab E2E Booking Lifecycle @helptab @e2e @regression', () => {
  test('[TC-HT-E2E-001] Verify complete Fan Repair booking lifecycle @tc-ht-e2e-001', async ({
    helptabCustomerApi,
    testBooking,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'HelpTab backend API URL not configured');

    const bookingWorkflow = new BookingWorkflow(helptabCustomerApi);
    const paymentWorkflow = new PaymentWorkflow(helptabCustomerApi);

    const booking = await bookingWorkflow.createBooking(testBooking);
    await paymentWorkflow.verifyOnlinePayment(booking.id, `txn-${booking.id}`, booking.baseAmount);

    const updated = await bookingWorkflow.fetchBooking(booking.id);
    expect(updated.id).toBe(booking.id);
  });
});
