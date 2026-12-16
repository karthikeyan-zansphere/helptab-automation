import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class ServiceManagementPage extends BasePage {
  readonly addServiceButton: Locator;
  readonly serviceNameInput: Locator;
  readonly basePriceInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, 'ServiceManagementPage');
    this.addServiceButton = page.getByRole('button', { name: /add service/i });
    this.serviceNameInput = page.getByLabel(/service name/i);
    this.basePriceInput = page.getByLabel(/base price|price/i);
    this.saveButton = page.getByRole('button', { name: /save/i });
  }

  async open(): Promise<void> {
    await this.goto('/services');
  }

  async createService(name: string, basePrice: number): Promise<void> {
    await this.click(this.addServiceButton);
    await this.fill(this.serviceNameInput, name);
    await this.fill(this.basePriceInput, String(basePrice));
    await this.click(this.saveButton);
  }
}
