import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class CustomerLoginScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'CustomerLoginScreen');
  }

  private get phoneInput(): string {
    return this.byContentDesc('customer-phone-input');
  }

  private get sendOtpButton(): string {
    return this.byContentDesc('customer-send-otp-button');
  }

  private get otpInput(): string {
    return this.byContentDesc('customer-otp-input');
  }

  private get verifyOtpButton(): string {
    return this.byContentDesc('customer-verify-otp-button');
  }

  async requestOtp(phone: string): Promise<void> {
    await this.type(this.phoneInput, phone);
    await this.tap(this.sendOtpButton);
  }

  async verifyOtp(otp: string): Promise<void> {
    await this.type(this.otpInput, otp);
    await this.tap(this.verifyOtpButton);
  }
}
