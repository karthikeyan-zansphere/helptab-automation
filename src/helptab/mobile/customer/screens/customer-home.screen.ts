import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class CustomerHomeScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'CustomerHomeScreen');
  }

  private get locationBanner(): string {
    return this.byContentDesc('customer-location-banner');
  }

  private get bookingsTab(): string {
    return this.byContentDesc('customer-bookings-tab');
  }

  private get notificationsButton(): string {
    return this.byContentDesc('customer-notifications-button');
  }

  async isLoaded(): Promise<boolean> {
    return this.isDisplayed(this.locationBanner);
  }

  async selectCategory(categoryName: string): Promise<void> {
    await this.scrollToText(categoryName);
    await this.tap(this.byText(categoryName));
  }

  async openBookings(): Promise<void> {
    await this.tap(this.bookingsTab);
  }

  async openNotifications(): Promise<void> {
    await this.tap(this.notificationsButton);
  }
}
