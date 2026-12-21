import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class CouponManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly newCouponButton: Locator;
  readonly codeInput: Locator;
  readonly descriptionInput: Locator;
  readonly typeSelect: Locator;
  readonly valueInput: Locator;
  readonly firstBookingOnlyCheckbox: Locator;
  readonly createCouponButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'CouponManagementPage');
    this.heading = page.getByRole('heading', { name: /^coupons$/i });
    this.searchInput = page.getByPlaceholder(/search/i);
    this.newCouponButton = page.getByRole('button', { name: /new coupon/i });
    this.codeInput = page.getByPlaceholder('WELCOME25', { exact: true }).or(page.getByLabel(/^code$/i));
    this.descriptionInput = page.getByPlaceholder(/25% off/i).or(page.getByLabel(/description/i));
    this.typeSelect = page.getByRole('dialog').getByRole('combobox').first();
    this.valueInput = page.getByPlaceholder('25', { exact: true }).or(page.getByLabel(/^value$/i));
    this.firstBookingOnlyCheckbox = page.getByRole('dialog').getByRole('checkbox').first();
    this.createCouponButton = page.getByRole('button', { name: /create coupon/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/coupons');
    await this.waitForVisible(this.heading);
  }
}
