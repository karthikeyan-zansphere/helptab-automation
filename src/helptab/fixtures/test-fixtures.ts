import { test as base, type BrowserContextOptions, type Page } from '@playwright/test';
import { join } from 'node:path';
import { AppiumDriver } from '../../shared/mobile/appium-driver.js';
import { Logger } from '../../shared/utils/logger.js';
import { HelpTabApiClient } from '../api/clients/helptab-api.client.js';
import { helptabEnv } from '../config/env.config.js';
import { HelpTabNetworkMock } from '../mocks/network-mock.js';
import { HelpTabAdminLoginPage, HelpTabDashboardPage } from '../pages/admin/index.js';
import { RollbackTracker } from './rollback-tracker.js';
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
  helptabMock: HelpTabNetworkMock;
  rollbackTracker: RollbackTracker;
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

export interface HelpTabWorkerFixtures {
  adminStorageState: BrowserContextOptions['storageState'] | undefined;
}

export const test = base.extend<HelpTabFixtures, HelpTabWorkerFixtures>({
  adminStorageState: [
    async ({ browser }, use) => {
      if (helptabEnv.useMock || !helptabEnv.adminUrl || !helptabEnv.adminUsername || !helptabEnv.adminPassword) {
        await use(undefined);
        return;
      }

      const authLogger = new Logger('AdminAuthWorker');
      const context = await browser.newContext({ baseURL: helptabEnv.adminUrl });
      const page = await context.newPage();
      let state: BrowserContextOptions['storageState'] | undefined;
      try {
        const loginPage = new HelpTabAdminLoginPage(page);
        const dashboard = new HelpTabDashboardPage(page);
        await loginPage.open();
        await loginPage.login(helptabEnv.adminUsername, helptabEnv.adminPassword);
        await dashboard.waitForVisible(dashboard.heading, 30_000);
        state = await context.storageState();
        authLogger.info('Cached authenticated Admin storageState once for worker');
      } catch (err) {
        authLogger.warn(`Worker storageState warmup skipped (${String(err)}); tests will fall back to per-test login`);
      } finally {
        await context.close();
      }
      await use(state);
    },
    { scope: 'worker' },
  ],

  helptabMock: async ({}, use) => {
    const mock = new HelpTabNetworkMock('SUCCESSFUL_BOOKING');
    try {
      await use(mock);
    } finally {
      await mock.rollback();
    }
  },

  rollbackTracker: async ({ request }, use) => {
    const tracker = new RollbackTracker(request, helptabEnv.apiUrl);
    try {
      await use(tracker);
    } finally {
      await tracker.rollbackAll();
    }
  },

  helptabAdminPage: async ({ browser, page, helptabMock, rollbackTracker, adminStorageState }, use, testInfo) => {
    const isAuthSpec = testInfo.file.replace(/\\/g, '/').endsWith('admin-auth.spec.ts');
    const reuseSession = !helptabEnv.useMock && !isAuthSpec && Boolean(adminStorageState);

    let activePage = page;
    let isolatedContext: Awaited<ReturnType<typeof browser.newContext>> | undefined;
    if (reuseSession) {
      isolatedContext = await browser.newContext({
        baseURL: helptabEnv.adminUrl,
        storageState: adminStorageState,
      });
      activePage = await isolatedContext.newPage();
    }

    if (helptabEnv.useMock) {
      await helptabMock.attach(activePage);
    } else {
      rollbackTracker.attachToPage(activePage);
    }

    try {
      await use(activePage);
    } finally {
      if (helptabEnv.useMock) {
        await helptabMock.rollback();
      } else {
        await rollbackTracker.rollbackAll();
      }
      if (isolatedContext) {
        await isolatedContext.close();
      }
    }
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
