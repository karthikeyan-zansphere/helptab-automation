import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class ServiceSelectionScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'ServiceSelectionScreen');
  }

  private get continueButton(): string {
    return this.byContentDesc('service-continue-button');
  }

  async selectSubcategory(subcategoryName: string): Promise<void> {
    await this.scrollToText(subcategoryName);
    await this.tap(this.byText(subcategoryName));
  }

  async selectService(serviceName: string): Promise<void> {
    await this.scrollToText(serviceName);
    await this.tap(this.byText(serviceName));
  }

  async proceed(): Promise<void> {
    await this.tap(this.continueButton);
  }
}
