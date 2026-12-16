import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class PaymentScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'PaymentScreen');
  }

  private get payOnlineButton(): string {
    return this.byContentDesc('pay-online-button');
  }

  private get paymentSuccessBanner(): string {
    return this.byContentDesc('payment-success-banner');
  }

  async payOnline(): Promise<void> {
    await this.tap(this.payOnlineButton);
  }

  async isPaymentSuccessful(): Promise<boolean> {
    return this.isDisplayed(this.paymentSuccessBanner, 20_000);
  }
}
