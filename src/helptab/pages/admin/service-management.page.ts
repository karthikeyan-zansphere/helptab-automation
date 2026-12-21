import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class ServiceManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly newServiceButton: Locator;
  readonly serviceNameInput: Locator;
  readonly categorySelect: Locator;
  readonly descriptionInput: Locator;
  readonly basePriceInput: Locator;
  readonly durationInput: Locator;
  readonly activeCheckbox: Locator;
  readonly createServiceButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'ServiceManagementPage');
    this.heading = page.getByRole('heading', { name: /^services$/i });
    this.searchInput = page.getByPlaceholder(/search services/i);
    this.newServiceButton = page.getByRole('button', { name: /new service|add service/i });
    this.serviceNameInput = page.getByLabel(/service name/i);
    this.categorySelect = page.getByLabel(/^category$/i);
    this.descriptionInput = page.getByLabel(/description/i);
    this.basePriceInput = page.getByLabel(/base price/i);
    this.durationInput = page.getByLabel(/duration/i);
    this.activeCheckbox = page.getByLabel(/^active$/i);
    this.createServiceButton = page.getByRole('button', { name: /create service|save/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/services');
    await this.waitForVisible(this.heading);
  }

  async createService(name: string, basePrice: number): Promise<void> {
    await this.click(this.newServiceButton);
    await this.fill(this.serviceNameInput, name);
    await this.fill(this.basePriceInput, String(basePrice));
    await this.click(this.createServiceButton);
  }
}
