import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class CustomerManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly newCustomerButton: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly createCustomerButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'CustomerManagementPage');
    this.heading = page.getByRole('heading', { name: /^customers$/i });
    this.searchInput = page.getByPlaceholder(/search customers/i);
    this.newCustomerButton = page.getByRole('button', { name: /new customer/i });
    this.fullNameInput = page.getByPlaceholder('Jane Doe').or(page.getByLabel(/full name/i));
    this.emailInput = page.getByPlaceholder('jane@example.com').or(page.getByLabel(/email address/i));
    this.phoneInput = page.getByPlaceholder('+919876543210').or(page.getByLabel(/phone number/i));
    this.createCustomerButton = page.getByRole('button', { name: /create customer/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/customers');
    await this.waitForVisible(this.heading);
  }

  customerRow(identifier: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(identifier, 'i') });
  }
}
