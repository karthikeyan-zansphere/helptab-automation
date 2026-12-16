import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class ServiceAreaPage extends BasePage {
  readonly addAreaButton: Locator;
  readonly areaNameInput: Locator;
  readonly pincodeInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, 'ServiceAreaPage');
    this.addAreaButton = page.getByRole('button', { name: /add service area/i });
    this.areaNameInput = page.getByLabel(/area name/i);
    this.pincodeInput = page.getByLabel(/pincode/i);
    this.saveButton = page.getByRole('button', { name: /save/i });
  }

  async open(): Promise<void> {
    await this.goto('/service-areas');
  }

  async createServiceArea(areaName: string, pincode: string): Promise<void> {
    await this.click(this.addAreaButton);
    await this.fill(this.areaNameInput, areaName);
    await this.fill(this.pincodeInput, pincode);
    await this.click(this.saveButton);
  }

  areaRow(pincode: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(pincode) });
  }
}
