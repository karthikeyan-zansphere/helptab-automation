import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class AddressScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'AddressScreen');
  }

  private get addAddressButton(): string {
    return this.byContentDesc('add-address-button');
  }

  private get addressLineInput(): string {
    return this.byContentDesc('address-line-input');
  }

  private get pincodeInput(): string {
    return this.byContentDesc('address-pincode-input');
  }

  private get saveAddressButton(): string {
    return this.byContentDesc('save-address-button');
  }

  async addAddress(line1: string, pincode: string): Promise<void> {
    await this.tap(this.addAddressButton);
    await this.type(this.addressLineInput, line1);
    await this.type(this.pincodeInput, pincode);
    await this.tap(this.saveAddressButton);
  }
}
