import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class ServiceAreaPage extends BasePage {
  readonly heading: Locator;
  readonly serviceAreasTab: Locator;
  readonly coverageRequestsTab: Locator;
  readonly searchAreasInput: Locator;
  readonly searchRequestsInput: Locator;
  readonly newAreaButton: Locator;
  readonly areaNameInput: Locator;
  readonly pincodeInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly activeCheckbox: Locator;
  readonly createAreaButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'ServiceAreaPage');
    this.heading = page.getByRole('heading', { name: /^service areas$/i });
    this.serviceAreasTab = page.getByRole('button', { name: /service areas/i }).or(page.getByRole('tab', { name: /service areas/i }));
    this.coverageRequestsTab = page.getByRole('button', { name: /coverage requests/i }).or(page.getByRole('tab', { name: /coverage requests/i }));
    this.searchAreasInput = page.getByPlaceholder(/search areas/i);
    this.searchRequestsInput = page.getByPlaceholder(/search requests/i);
    this.newAreaButton = page.getByRole('button', { name: /new area|add service area/i });
    this.areaNameInput = page.getByLabel(/area name/i);
    this.pincodeInput = page.getByLabel(/pincode/i);
    this.cityInput = page.getByLabel(/city/i);
    this.stateInput = page.getByLabel(/state/i);
    this.activeCheckbox = page.getByLabel(/^active$/i);
    this.createAreaButton = page.getByRole('button', { name: /create area|save/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/service-areas');
    await this.waitForVisible(this.heading);
  }

  async createServiceArea(areaName: string, pincode: string): Promise<void> {
    await this.click(this.newAreaButton);
    await this.fill(this.areaNameInput, areaName);
    await this.fill(this.pincodeInput, pincode);
    await this.click(this.createAreaButton);
  }

  areaRow(pincode: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(pincode) });
  }
}
