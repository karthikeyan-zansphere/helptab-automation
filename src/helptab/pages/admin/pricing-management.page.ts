import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class PricingManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly newPricingRuleButton: Locator;
  readonly labelInput: Locator;
  readonly baseFeeInput: Locator;
  readonly taxInput: Locator;
  readonly cancelFeeInput: Locator;
  readonly cancelWindowInput: Locator;
  readonly createRuleButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'PricingManagementPage');
    this.heading = page.getByRole('heading', { name: /pricing rules/i });
    this.searchInput = page.getByPlaceholder(/search/i);
    this.newPricingRuleButton = page.getByRole('button', { name: /new pricing rule/i });
    this.labelInput = page.getByPlaceholder('Default Tier').or(page.getByLabel(/^label$/i));
    this.baseFeeInput = page.getByPlaceholder(/5000/i).or(page.getByLabel(/base fee/i));
    this.taxInput = page.getByPlaceholder('18').or(page.getByLabel(/tax %/i));
    this.cancelFeeInput = page.getByPlaceholder('10').or(page.getByLabel(/cancel fee %/i));
    this.cancelWindowInput = page.getByPlaceholder('120').or(page.getByLabel(/cancel window/i));
    this.createRuleButton = page.getByRole('button', { name: /create rule/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/pricing');
    await this.waitForVisible(this.heading);
  }
}
