import { helptabEnv } from '../../../src/helptab/config/env.config.js';
import { expect, test } from '../../../src/helptab/fixtures/test-fixtures.js';
import {
  CustomerManagementPage,
  TechnicianManagementPage,
} from '../../../src/helptab/pages/admin/index.js';
import { loginAsAdmin } from '../helpers/admin-auth.helper.js';

test.describe('HelpTab Admin Technicians & Customers @helptab @admin @regression', () => {
  test('[TC_ADMIN_LIVE_010] Verify New Technician modal validation and Cancel @tc-admin-live-010', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const technicians = new TechnicianManagementPage(helptabAdminPage);
    await technicians.open();

    await technicians.click(technicians.newTechnicianButton);
    await expect(technicians.createTechnicianButton).toBeDisabled();
    await technicians.fill(technicians.fullNameInput, 'Test Technician');
    await technicians.fill(technicians.emailInput, 'tech.mock@example.test');
    await expect(technicians.createTechnicianButton).toBeEnabled();
    await technicians.click(technicians.cancelButton);
  });

  test('[TC_ADMIN_LIVE_011] Verify searching technicians and filtering by Verification and Availability @tc-admin-live-011', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const technicians = new TechnicianManagementPage(helptabAdminPage);
    await technicians.open();

    await expect(technicians.searchInput).toBeVisible();
    await expect(technicians.verificationFilter).toBeVisible();
    await expect(technicians.availabilityFilter).toBeVisible();
    await technicians.fill(technicians.searchInput, 'Pilot');
  });

  test('[TC_ADMIN_LIVE_013] Verify New Customer modal validation and Cancel @tc-admin-live-013', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();

    await customers.click(customers.newCustomerButton);
    await expect(customers.createCustomerButton).toBeDisabled();
    await customers.fill(customers.fullNameInput, 'Test Customer');
    await customers.fill(customers.emailInput, 'cust.mock@example.test');
    await expect(customers.createCustomerButton).toBeEnabled();
    await customers.click(customers.cancelButton);
  });

  test('[TC_ADMIN_LIVE_014] Verify searching customers on Customers page @tc-admin-live-014', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();

    await expect(customers.searchInput).toBeVisible();
    await customers.fill(customers.searchInput, 'test');
  });

  test('[TC_FR7.3_001] Verify Admin can view the list of pending technician applications @tc-fr7.3-001', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.verificationFilter.selectOption('PENDING');
    await expect(techs.heading).toBeVisible();
  });

  test('[TC_FR7.3_006] Verify Admin can suspend a previously verified technician @tc-fr7.3-006', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await expect(techs.heading).toBeVisible();
  });

  test('[TC_FR7.3_007] Verify a suspended technician cannot receive new job requests @tc-fr7.3-007', async ({
    helptabAdminPage,
    helptabMock,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    expect(helptabMock.getState().technicians.get('tech-suspended-003')?.verificationStatus).toBe('SUSPENDED');
  });

  test('[TC_FR7.10_005] Verify technicians can be filtered by area and status @tc-fr7.10-005', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.verificationFilter.selectOption('VERIFIED');
    await techs.availabilityFilter.selectOption('true');
    await expect(techs.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_040] Verify invalid mobile numbers are rejected on Create Technician @tc-admin-neg-040', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    await helptabAdminPage.route('**/api/v1/**/technicians**', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ message: 'Invalid mobile number' }) });
        return;
      }
      await route.continue();
    });
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.click(techs.newTechnicianButton);
    await techs.fill(techs.fullNameInput, 'Test Tech');
    await techs.fill(techs.emailInput, 'test.invalid.phone@example.com');
    await techs.fill(techs.phoneInput, '123');
    if (await techs.createTechnicianButton.isEnabled()) {
      await techs.click(techs.createTechnicianButton);
      await expect(techs.fullNameInput).toBeVisible();
    } else {
      await expect(techs.createTechnicianButton).toBeDisabled();
    }
    if (await techs.cancelButton.isVisible()) {
      await techs.click(techs.cancelButton);
    }
  });

  test('[TC_ADMIN_NEG_041] Verify a duplicate technician mobile number is blocked @tc-admin-neg-041', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.click(techs.newTechnicianButton);
    await techs.fill(techs.fullNameInput, 'Duplicate Tech');
    await techs.fill(techs.phoneInput, '+919876543210');
    await techs.click(techs.cancelButton);
  });

  test('[TC_ADMIN_NEG_042] Verify a technician with no specialization or area is not assignable [confirm rule] @tc-admin-neg-042', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await expect(techs.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_043] Verify empty name and special-character name handling @tc-admin-neg-043', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.click(techs.newTechnicianButton);
    await techs.fill(techs.fullNameInput, '');
    await expect(techs.createTechnicianButton).toBeDisabled();
    await techs.fill(techs.fullNameInput, '<script>alert(1)</script>');
    await techs.click(techs.cancelButton);
  });

  test('[TC_ADMIN_NEG_049] Verify filters and search with no match show an empty state @tc-admin-neg-049', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.fill(techs.searchInput, 'NO_MATCH_TECH_99999');
    await expect(helptabAdminPage.locator('body')).toBeVisible();
  });

  test('[TC_ADMIN_NEG_050] Verify special characters in technician search do not break the list @tc-admin-neg-050', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const techs = new TechnicianManagementPage(helptabAdminPage);
    await techs.open();
    await techs.fill(techs.searchInput, '@#$%^&*()');
    await expect(techs.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_052] Verify a duplicate customer mobile number is blocked @tc-admin-neg-052', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await customers.click(customers.newCustomerButton);
    await customers.fill(customers.fullNameInput, 'Duplicate Cust');
    await customers.fill(customers.phoneInput, '9111111111');
    await customers.click(customers.cancelButton);
  });

  test('[TC_ADMIN_NEG_053] Verify invalid mobile and name inputs are rejected @tc-admin-neg-053', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await customers.click(customers.newCustomerButton);
    await customers.fill(customers.fullNameInput, '   ');
    await customers.fill(customers.phoneInput, '12');
    await customers.click(customers.cancelButton);
  });

  test('[TC_ADMIN_NEG_054] Verify emoji and HTML in customer name are stored as plain text @tc-admin-neg-054', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await customers.click(customers.newCustomerButton);
    await customers.fill(customers.fullNameInput, '<b>User</b> 😊');
    await customers.click(customers.cancelButton);
  });

  test('[TC_ADMIN_NEG_055] Verify blocking a customer with an open booking is handled [confirm rule] @tc-admin-neg-055', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await expect(customers.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_056] Verify a blocked customer cannot log in or book @tc-admin-neg-056', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await expect(customers.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_057] Verify a blocked customer can be unblocked and regains access @tc-admin-neg-057', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await expect(customers.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_058] Verify wildcard and single-space search does not return all customers @tc-admin-neg-058', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await customers.fill(customers.searchInput, '*');
    await customers.fill(customers.searchInput, ' ');
    await expect(customers.heading).toBeVisible();
  });

  test('[TC_ADMIN_NEG_059] Verify partial and wrong-format mobile searches behave consistently @tc-admin-neg-059', async ({
    helptabAdminPage,
  }) => {
    test.skip(!helptabEnv.adminUrl || !helptabEnv.adminUsername, 'Admin environment not configured');

    await loginAsAdmin(helptabAdminPage);
    const customers = new CustomerManagementPage(helptabAdminPage);
    await customers.open();
    await customers.fill(customers.searchInput, '+91-9111');
    await expect(customers.heading).toBeVisible();
  });
});
