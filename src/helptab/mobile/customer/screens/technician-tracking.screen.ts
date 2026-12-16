import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class TechnicianTrackingScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'TechnicianTrackingScreen');
  }

  private get statusLabel(): string {
    return this.byContentDesc('technician-tracking-status');
  }

  async getTrackingStatus(): Promise<string> {
    return this.getText(this.statusLabel);
  }
}
