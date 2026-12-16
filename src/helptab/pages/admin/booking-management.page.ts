import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class BookingManagementPage extends BasePage {
  readonly searchInput: Locator;
  readonly statusFilter: Locator;

  constructor(page: Page) {
    super(page, 'BookingManagementPage');
    this.searchInput = page.getByPlaceholder(/search booking/i).or(page.getByLabel(/search/i));
    this.statusFilter = page.getByLabel(/status/i);
  }

  async open(): Promise<void> {
    await this.goto('/bookings');
  }

  bookingRow(bookingId: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(bookingId, 'i') });
  }

  async openBookingDetails(bookingId: string): Promise<void> {
    await this.click(this.bookingRow(bookingId).getByRole('link', { name: /view|details/i }));
  }
}
