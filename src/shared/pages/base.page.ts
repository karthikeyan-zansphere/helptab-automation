import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { Logger } from '../utils/logger.js';

export abstract class BasePage {
  protected readonly logger: Logger;

  constructor(
    protected readonly page: Page,
    pageName: string
  ) {
    this.logger = new Logger(pageName);
  }

  async goto(path: string): Promise<void> {
    this.logger.info(`Navigating to ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async waitForVisible(locator: Locator, timeout = 10_000): Promise<void> {
    await expect(locator).toBeVisible({ timeout });
  }

  async click(locator: Locator): Promise<void> {
    await this.waitForVisible(locator);
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await this.waitForVisible(locator);
    await locator.fill(value);
  }

  async selectOption(locator: Locator, value: string): Promise<void> {
    await this.waitForVisible(locator);
    await locator.selectOption(value);
  }

  async captureScreenshot(filePath: string): Promise<Buffer> {
    return this.page.screenshot({ path: filePath, fullPage: true });
  }
}
