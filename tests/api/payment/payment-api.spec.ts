import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';

test.describe('HelpTab Payment API @helptab @api @regression', () => {
  test('[TC-HT-API-005] Verify payment verification rejects invalid payload @tc-ht-api-005', async ({
    helptabCustomerApi,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'API URL not configured');

    const res = await helptabCustomerApi.verifyPayment({ bookingId: '', transactionRef: '' });
    expect(res.ok()).toBeFalsy();
  });
});
