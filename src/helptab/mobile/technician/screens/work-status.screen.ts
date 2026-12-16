import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class WorkStatusScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'WorkStatusScreen');
  }

  private get enRouteButton(): string {
    return this.byContentDesc('mark-en-route-button');
  }

  private get arrivedButton(): string {
    return this.byContentDesc('mark-arrived-button');
  }

  private get startOtpInput(): string {
    return this.byContentDesc('technician-start-otp-input');
  }

  private get verifyStartOtpButton(): string {
    return this.byContentDesc('verify-start-otp-button');
  }

  async markEnRoute(): Promise<void> {
    await this.tap(this.enRouteButton);
  }

  async markArrived(): Promise<void> {
    await this.tap(this.arrivedButton);
  }

  async submitStartOtp(otp: string): Promise<void> {
    await this.type(this.startOtpInput, otp);
    await this.tap(this.verifyStartOtpButton);
  }
}
