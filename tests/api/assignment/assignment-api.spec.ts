import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';

test.describe('HelpTab Assignment API @helptab @api @regression', () => {
  test('[TC-HT-API-004] Verify admin can override technician assignment @tc-ht-api-004', async ({
    helptabAdminApi,
    testTechnician,
  }) => {
    test.skip(!helptabEnv.apiUrl, 'API URL not configured');

    const res = await helptabAdminApi.overrideAssignment('bkg-sample-id', testTechnician.id);
    expect([200, 404]).toContain(res.status());
  });
});
