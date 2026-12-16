import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class AvailabilityScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'AvailabilityScreen');
  }

  private get saveAvailabilityButton(): string {
    return this.byContentDesc('save-availability-button');
  }

  async selectSlot(slotLabel: string): Promise<void> {
    await this.tap(this.byText(slotLabel));
  }

  async save(): Promise<void> {
    await this.tap(this.saveAvailabilityButton);
  }
}
