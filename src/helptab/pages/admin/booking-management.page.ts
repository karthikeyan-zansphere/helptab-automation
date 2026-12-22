import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class BookingManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly statusFilter: Locator;
  readonly activeBookingsButton: Locator;
  readonly bookingHistoryButton: Locator;
  readonly columnsButton: Locator;
  readonly fullDetailsButton: Locator;
  readonly reassignButton: Locator;
  readonly cancelBookingButton: Locator;
  readonly internalNoteInput: Locator;
  readonly saveNoteButton: Locator;

  constructor(page: Page) {
    super(page, 'BookingManagementPage');
    this.heading = page.getByRole('heading', { name: /^bookings$/i });
    this.searchInput = page.getByPlaceholder(/search bookings/i).or(page.getByLabel(/search/i));
    this.statusFilter = page.getByRole('combobox').first();
    this.activeBookingsButton = page.getByRole('button', { name: /active bookings/i });
    this.bookingHistoryButton = page.getByRole('button', { name: /booking history/i });
    this.columnsButton = page.getByRole('button', { name: /^columns$/i });
    this.fullDetailsButton = page
      .getByRole('link', { name: /full details/i })
      .or(page.getByRole('button', { name: /full details/i }))
      .first();
    this.reassignButton = page.getByRole('button', { name: /reassign|assign technician/i });
    this.cancelBookingButton = page.getByRole('button', { name: /cancel booking/i });
    this.internalNoteInput = page.getByPlaceholder(/add.*note|internal note/i).or(page.getByRole('textbox', { name: /note/i }));
    this.saveNoteButton = page.getByRole('button', { name: /save note|add note/i });
  }

  async open(): Promise<void> {
    await this.goto('/bookings');
    await this.waitForVisible(this.heading);
  }

  bookingRow(bookingId: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(bookingId, 'i') });
  }

  async openBookingSummary(bookingId: string): Promise<void> {
    await this.click(this.bookingRow(bookingId));
  }

  async openBookingDetails(bookingId: string): Promise<void> {
    await this.openBookingSummary(bookingId);
    await this.click(this.fullDetailsButton);
  }
}
