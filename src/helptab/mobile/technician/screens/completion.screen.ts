import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class CompletionScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'CompletionScreen');
  }

  private get completeWorkButton(): string {
    return this.byContentDesc('complete-work-button');
  }

  private get completionOtpInput(): string {
    return this.byContentDesc('technician-completion-otp-input');
  }

  private get verifyCompletionOtpButton(): string {
    return this.byContentDesc('verify-completion-otp-button');
  }

  async completeWorkWithOtp(otp: string): Promise<void> {
    await this.tap(this.completeWorkButton);
    await this.type(this.completionOtpInput, otp);
    await this.tap(this.verifyCompletionOtpButton);
  }
}
