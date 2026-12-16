import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class BookingScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'BookingScreen');
  }

  private get confirmBookingButton(): string {
    return this.byContentDesc('confirm-booking-button');
  }

  async selectDateAndSlot(dateLabel: string, slotLabel: string): Promise<void> {
    await this.tap(this.byText(dateLabel));
    await this.tap(this.byText(slotLabel));
  }

  async confirmBooking(): Promise<void> {
    await this.tap(this.confirmBookingButton);
  }
}
