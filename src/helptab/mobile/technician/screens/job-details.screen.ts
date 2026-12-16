import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class JobDetailsScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'JobDetailsScreen');
  }

  private get customerNameLabel(): string {
    return this.byContentDesc('job-customer-name');
  }

  private get customerAddressLabel(): string {
    return this.byContentDesc('job-customer-address');
  }

  async getCustomerName(): Promise<string> {
    return this.getText(this.customerNameLabel);
  }

  async getCustomerAddress(): Promise<string> {
    return this.getText(this.customerAddressLabel);
  }
}
