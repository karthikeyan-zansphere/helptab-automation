import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class PaymentManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly allTransactionsTab: Locator;
  readonly capturedTab: Locator;
  readonly failedTab: Locator;
  readonly refundedTab: Locator;

  constructor(page: Page) {
    super(page, 'PaymentManagementPage');
    this.heading = page.getByRole('heading', { name: /^payments$/i });
    this.searchInput = page.getByPlaceholder(/search transactions/i).or(page.getByLabel(/search/i));
    this.allTransactionsTab = page.getByRole('button', { name: /all transactions/i }).or(page.getByRole('tab', { name: /all transactions/i }));
    this.capturedTab = page.getByRole('button', { name: /^captured$/i }).or(page.getByRole('tab', { name: /^captured$/i }));
    this.failedTab = page.getByRole('button', { name: /^failed$/i }).or(page.getByRole('tab', { name: /^failed$/i }));
    this.refundedTab = page.getByRole('button', { name: /^refunded$/i }).or(page.getByRole('tab', { name: /^refunded$/i }));
  }

  async open(): Promise<void> {
    await this.goto('/payments');
    await this.waitForVisible(this.heading);
  }

  paymentRow(bookingId: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(bookingId, 'i') });
  }
}
