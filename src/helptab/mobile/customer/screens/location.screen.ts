import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class LocationScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'LocationScreen');
  }

  private get pincodeInput(): string {
    return this.byContentDesc('pincode-input');
  }

  private get checkServiceabilityButton(): string {
    return this.byContentDesc('check-serviceability-button');
  }

  private get unsupportedBanner(): string {
    return this.byContentDesc('unsupported-pincode-message');
  }

  async enterPincode(pincode: string): Promise<void> {
    await this.type(this.pincodeInput, pincode);
    await this.tap(this.checkServiceabilityButton);
  }

  async isUnsupportedMessageDisplayed(): Promise<boolean> {
    return this.isDisplayed(this.unsupportedBanner);
  }
}
