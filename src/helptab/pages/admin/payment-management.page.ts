import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class PaymentManagementPage extends BasePage {
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page, 'PaymentManagementPage');
    this.searchInput = page.getByPlaceholder(/search payment|booking/i).or(page.getByLabel(/search/i));
  }

  async open(): Promise<void> {
    await this.goto('/payments');
  }

  paymentRow(bookingId: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(bookingId, 'i') });
  }
}
