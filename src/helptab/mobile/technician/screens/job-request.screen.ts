import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class JobRequestScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'JobRequestScreen');
  }

  private get acceptJobButton(): string {
    return this.byContentDesc('accept-job-button');
  }

  private get rejectJobButton(): string {
    return this.byContentDesc('reject-job-button');
  }

  async acceptJob(): Promise<void> {
    await this.tap(this.acceptJobButton);
  }

  async rejectJob(): Promise<void> {
    await this.tap(this.rejectJobButton);
  }
}
