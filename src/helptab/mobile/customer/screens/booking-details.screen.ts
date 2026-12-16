import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class BookingDetailsScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'BookingDetailsScreen');
  }

  private get startOtpText(): string {
    return this.byContentDesc('customer-start-otp');
  }

  private get completionOtpText(): string {
    return this.byContentDesc('customer-completion-otp');
  }

  private get approveChargeButton(): string {
    return this.byContentDesc('approve-additional-charge-button');
  }

  private get rejectChargeButton(): string {
    return this.byContentDesc('reject-additional-charge-button');
  }

  async getStartOtp(): Promise<string> {
    return this.getText(this.startOtpText);
  }

  async getCompletionOtp(): Promise<string> {
    return this.getText(this.completionOtpText);
  }

  async approveAdditionalCharge(): Promise<void> {
    await this.tap(this.approveChargeButton);
  }

  async rejectAdditionalCharge(): Promise<void> {
    await this.tap(this.rejectChargeButton);
  }
}
