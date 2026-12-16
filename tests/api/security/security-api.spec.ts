import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';

test.describe('HelpTab Security API @helptab @api @regression', () => {
  test('[TC-HT-API-006] Verify unauthenticated customer profile request is rejected @tc-ht-api-006', async ({
    helptabApi,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'API URL not configured');

    const res = await helptabApi.getCustomerProfile();
    expect([401, 403]).toContain(res.status());
  });
});
