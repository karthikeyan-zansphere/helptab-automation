import type { Browser } from 'webdriverio';
import { BaseScreen } from '../../../../shared/mobile/base-screen.js';

export class AdditionalChargeScreen extends BaseScreen {
  constructor(driver: Browser) {
    super(driver, 'AdditionalChargeScreen');
  }

  private get addChargeButton(): string {
    return this.byContentDesc('add-additional-charge-button');
  }

  private get descriptionInput(): string {
    return this.byContentDesc('additional-charge-description-input');
  }

  private get amountInput(): string {
    return this.byContentDesc('additional-charge-amount-input');
  }

  private get submitChargeButton(): string {
    return this.byContentDesc('submit-additional-charge-button');
  }

  async requestAdditionalCharge(description: string, amount: number): Promise<void> {
    await this.tap(this.addChargeButton);
    await this.type(this.descriptionInput, description);
    await this.type(this.amountInput, String(amount));
    await this.tap(this.submitChargeButton);
  }
}
