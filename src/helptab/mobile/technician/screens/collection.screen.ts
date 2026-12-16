import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class CollectionScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'CollectionScreen');
  }

  private get cashCollectionButton(): string {
    return this.byContentDesc('collect-cash-button');
  }

  private get onlineCollectionButton(): string {
    return this.byContentDesc('collect-online-button');
  }

  private get collectionOtpInput(): string {
    return this.byContentDesc('collection-otp-input');
  }

  private get verifyCollectionOtpButton(): string {
    return this.byContentDesc('verify-collection-otp-button');
  }

  async collectCash(otp: string): Promise<void> {
    await this.tap(this.cashCollectionButton);
    await this.type(this.collectionOtpInput, otp);
    await this.tap(this.verifyCollectionOtpButton);
  }

  async collectOnline(): Promise<void> {
    await this.tap(this.onlineCollectionButton);
  }
}
