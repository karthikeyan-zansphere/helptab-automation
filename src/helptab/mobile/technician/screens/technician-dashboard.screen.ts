import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class TechnicianDashboardScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'TechnicianDashboardScreen');
  }

  private get onlineToggle(): string {
    return this.byContentDesc('technician-online-toggle');
  }

  private get availabilityTab(): string {
    return this.byContentDesc('technician-availability-tab');
  }

  async isLoaded(): Promise<boolean> {
    return this.isDisplayed(this.onlineToggle);
  }

  async toggleOnlineStatus(): Promise<void> {
    await this.tap(this.onlineToggle);
  }

  async openAvailability(): Promise<void> {
    await this.tap(this.availabilityTab);
  }
}
