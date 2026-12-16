import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class TechnicianLoginScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'TechnicianLoginScreen');
  }

  private get phoneInput(): string {
    return this.byContentDesc('technician-phone-input');
  }

  private get sendOtpButton(): string {
    return this.byContentDesc('technician-send-otp-button');
  }

  private get otpInput(): string {
    return this.byContentDesc('technician-otp-input');
  }

  private get verifyOtpButton(): string {
    return this.byContentDesc('technician-verify-otp-button');
  }

  async loginWithOtp(phone: string, otp: string): Promise<void> {
    await this.type(this.phoneInput, phone);
    await this.tap(this.sendOtpButton);
    await this.type(this.otpInput, otp);
    await this.tap(this.verifyOtpButton);
  }
}
