import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class ReportsPage extends BasePage {
  readonly heading: Locator;
  readonly exportCsvButton: Locator;
  readonly days7Button: Locator;
  readonly days30Button: Locator;
  readonly days90Button: Locator;

  constructor(page: Page) {
    super(page, 'ReportsPage');
    this.heading = page.getByRole('heading', { name: /^reports$/i });
    this.exportCsvButton = page.getByRole('button', { name: /export csv/i });
    this.days7Button = page.getByRole('button', { name: /^7 days$/i });
    this.days30Button = page.getByRole('button', { name: /^30 days$/i });
    this.days90Button = page.getByRole('button', { name: /^90 days$/i });
  }

  async open(): Promise<void> {
    await this.goto('/reports');
    await this.waitForVisible(this.heading);
  }

  reportTab(name: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^${name}$`, 'i') }).or(
      this.page.getByRole('tab', { name: new RegExp(`^${name}$`, 'i') })
    );
  }
}
