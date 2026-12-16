import { test as base, type Page } from '@playwright/test';
import { join } from 'node:path';
import { AppiumDriver } from '../../shared/mobile/appium-driver.js';
import { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import { helptabEnv } from '../config/env.config.js';
import {
  createPilotBookingInput,
  createTestCustomer,
  createTestTechnician,
  type HelpTabBookingInput,
  type HelpTabCustomerData,
  type HelpTabTechnicianData,
} from '../test-data/helptab-test-data.js';

export interface HelpTabFixtures {
  helptabAdminPage: Page;
  helptabApi: HelpTabApiClient;
  helptabAdminApi: HelpTabApiClient;
  helptabCustomerApi: HelpTabApiClient;
  helptabTechnicianApi: HelpTabApiClient;
  customerApp: AppiumDriver;
  technicianApp: AppiumDriver;
  testCustomer: HelpTabCustomerData;
  testTechnician: HelpTabTechnicianData;
  testBooking: HelpTabBookingInput;
}

export const test = base.extend<HelpTabFixtures>({
  helptabAdminPage: async ({ page }, use) => {
    await use(page);
  },

  helptabApi: async ({ request }, use) => {
    await use(new HelpTabApiClient(request, helptabEnv.apiUrl, 'HelpTabApi'));
  },

  helptabAdminApi: async ({ request }, use) => {
    await use(new HelpTabApiClient(request, helptabEnv.apiUrl, 'HelpTabAdminApi'));
  },

  helptabCustomerApi: async ({ request }, use) => {
    await use(new HelpTabApiClient(request, helptabEnv.apiUrl, 'HelpTabCustomerApi'));
  },

  helptabTechnicianApi: async ({ request }, use) => {
    await use(new HelpTabApiClient(request, helptabEnv.apiUrl, 'HelpTabTechnicianApi'));
  },

  customerApp: async ({}, use, testInfo) => {
    const driver = new AppiumDriver('CustomerAndroid');
    await driver.start({
      appiumServerUrl: helptabEnv.appiumServerUrl,
      udid: helptabEnv.customerDeviceUdid,
      appPackage: helptabEnv.customerAppPackage,
      appActivity: helptabEnv.customerAppActivity,
    });
    try {
      await use(driver);
    } finally {
      if (testInfo.status !== testInfo.expectedStatus && driver.isStarted) {
        const screenshotPath = join(testInfo.outputDir, 'customer-android-failure.png');
        await driver.saveScreenshot(screenshotPath);
      }
      await driver.quit();
    }
  },

  technicianApp: async ({}, use, testInfo) => {
    const driver = new AppiumDriver('TechnicianAndroid');
    await driver.start({
      appiumServerUrl: helptabEnv.appiumServerUrl,
      udid: helptabEnv.technicianDeviceUdid,
      appPackage: helptabEnv.technicianAppPackage,
      appActivity: helptabEnv.technicianAppActivity,
    });
    try {
      await use(driver);
    } finally {
      if (testInfo.status !== testInfo.expectedStatus && driver.isStarted) {
        const screenshotPath = join(testInfo.outputDir, 'technician-android-failure.png');
        await driver.saveScreenshot(screenshotPath);
      }
      await driver.quit();
    }
  },

  testCustomer: async ({}, use) => {
    await use(createTestCustomer());
  },

  testTechnician: async ({}, use) => {
    await use(createTestTechnician());
  },

  testBooking: async ({}, use) => {
    await use(createPilotBookingInput());
  },
});

export { expect } from '@playwright/test';
