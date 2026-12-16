import { remote, type Browser } from 'webdriverio';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { Logger } from '../utils/logger.js';

export interface AndroidSessionConfig {
  appiumServerUrl: string;
  udid: string;
  appPackage: string;
  appActivity: string;
  noReset?: boolean;
  autoGrantPermissions?: boolean;
  newCommandTimeout?: number;
}

export class AppiumDriver {
  private readonly logger: Logger;
  private driver?: Browser;

  constructor(private readonly sessionName: string) {
    this.logger = new Logger(`AppiumDriver:${sessionName}`);
  }

  get instance(): Browser {
    if (!this.driver) {
      throw new Error(`Appium session "${this.sessionName}" is not started.`);
    }
    return this.driver;
  }

  get isStarted(): boolean {
    return this.driver !== undefined;
  }

  async start(config: AndroidSessionConfig): Promise<Browser> {
    if (this.driver) {
      return this.driver;
    }

    if (!config.appiumServerUrl) {
      throw new Error('APPIUM_SERVER_URL is not configured.');
    }
    if (!config.udid) {
      throw new Error(`Device UDID is not configured for ${this.sessionName}.`);
    }
    if (!config.appPackage || !config.appActivity) {
      throw new Error(`App package/activity is not configured for ${this.sessionName}.`);
    }

    const parsed = new URL(config.appiumServerUrl);
    const protocol = parsed.protocol.replace(':', '') as 'http' | 'https';
    const hostname = parsed.hostname;
    const port = parsed.port ? Number(parsed.port) : protocol === 'https' ? 443 : 4723;
    const path = parsed.pathname === '/' ? '/' : parsed.pathname;

    this.logger.info('Starting Appium Android session', {
      udid: config.udid,
      appPackage: config.appPackage,
      appActivity: config.appActivity,
    });

    this.driver = await remote({
      protocol,
      hostname,
      port,
      path,
      logLevel: 'warn',
      capabilities: {
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:udid': config.udid,
        'appium:appPackage': config.appPackage,
        'appium:appActivity': config.appActivity,
        'appium:noReset': config.noReset ?? false,
        'appium:autoGrantPermissions': config.autoGrantPermissions ?? true,
        'appium:newCommandTimeout': config.newCommandTimeout ?? 180,
      },
    });

    return this.driver;
  }

  async saveScreenshot(filePath: string): Promise<void> {
    if (!this.driver) {
      return;
    }
    const base64 = await this.driver.takeScreenshot();
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, Buffer.from(base64, 'base64'));
    this.logger.info(`Saved Android screenshot to ${filePath}`);
  }

  async quit(): Promise<void> {
    if (!this.driver) {
      return;
    }
    try {
      this.logger.info('Closing Appium session');
      await this.driver.deleteSession();
    } catch (error) {
      this.logger.warn('Error closing Appium session', {
        message: error instanceof Error ? error.message : String(error),
      });
    } finally {
      this.driver = undefined;
    }
  }
}
