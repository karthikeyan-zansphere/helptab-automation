import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';

test.describe('HelpTab Auth API @helptab @api @regression', () => {
  test('[TC-HT-API-001] Verify customer OTP verification rejects invalid OTP @tc-ht-api-001', async ({
    helptabCustomerApi,
    testCustomer,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'API URL not configured');

    const res = await helptabCustomerApi.verifyCustomerOtp(testCustomer.phone, '000000');
    expect(res.status()).toBe(401);
  });
});
