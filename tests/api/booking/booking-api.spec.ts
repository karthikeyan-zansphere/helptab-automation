import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import { PILOT_SCOPE } from '../../../src/helptab/test-data/helptab-test-data.js';
import { BookingWorkflow } from '../../../src/helptab/workflows/index.js';

test.describe('HelpTab Booking API @helptab @api @regression', () => {
  test('[TC-HT-API-002] Verify pilot pincode 600099 is serviceable and 600001 is not @tc-ht-api-002', async ({
    helptabApi,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'API URL not configured');

    const bookingWorkflow = new BookingWorkflow(helptabApi);
    expect(await bookingWorkflow.verifyServiceability(PILOT_SCOPE.pincode)).toBe(true);
    expect(await bookingWorkflow.verifyServiceability(PILOT_SCOPE.unsupportedPincode)).toBe(false);
  });

  test('[TC-HT-API-003] Verify booking creation with valid Fan Repair pilot request @tc-ht-api-003', async ({
    helptabCustomerApi,
    testBooking,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'API URL not configured');

    const bookingWorkflow = new BookingWorkflow(helptabCustomerApi);
    const created = await bookingWorkflow.createBooking(testBooking);
    expect(created.pincode).toBe(PILOT_SCOPE.pincode);
    expect(created.totalAmount).toBeGreaterThanOrEqual(created.baseAmount);
  });
});
