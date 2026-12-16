import type { Browser } from 'webdriverio';
import { Logger } from '../utils/logger.js';

export abstract class BaseScreen {
  protected readonly logger: Logger;

  constructor(
    protected readonly driver: Browser,
    screenName: string
  ) {
    this.logger = new Logger(screenName);
  }

  protected byResourceId(id: string): string {
    return `android=new UiSelector().resourceId("${id}")`;
  }

  protected byText(text: string): string {
    return `android=new UiSelector().text("${text}")`;
  }

  protected byTextContains(partial: string): string {
    return `android=new UiSelector().textContains("${partial}")`;
  }

  protected byContentDesc(desc: string): string {
    return `~${desc}`;
  }

  async waitForDisplayed(selector: string, timeout = 15_000): Promise<void> {
    const el = await this.driver.$(selector);
    await el.waitForDisplayed({ timeout });
  }

  async tap(selector: string, timeout = 15_000): Promise<void> {
    await this.waitForDisplayed(selector, timeout);
    const el = await this.driver.$(selector);
    await el.click();
  }

  async type(selector: string, value: string, timeout = 15_000): Promise<void> {
    await this.waitForDisplayed(selector, timeout);
    const el = await this.driver.$(selector);
    await el.clearValue();
    await el.setValue(value);
  }

  async getText(selector: string, timeout = 15_000): Promise<string> {
    await this.waitForDisplayed(selector, timeout);
    const el = await this.driver.$(selector);
    return el.getText();
  }

  async isDisplayed(selector: string, timeout = 3_000): Promise<boolean> {
    try {
      const el = await this.driver.$(selector);
      await el.waitForDisplayed({ timeout });
      return true;
    } catch {
      return false;
    }
  }

  async scrollToText(text: string): Promise<void> {
    const selector = `android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("${text}")`;
    await this.driver.$(selector).waitForDisplayed({ timeout: 10_000 });
  }
}
