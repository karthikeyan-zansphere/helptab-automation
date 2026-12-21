import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class HelpTabDashboardPage extends BasePage {
  readonly heading: Locator;
  readonly navDashboard: Locator;
  readonly navBookings: Locator;
  readonly navTechnicians: Locator;
  readonly navCustomers: Locator;
  readonly navCategories: Locator;
  readonly navServices: Locator;
  readonly navServiceAreas: Locator;
  readonly navPayments: Locator;
  readonly navPricingRules: Locator;
  readonly navCoupons: Locator;
  readonly navReports: Locator;
  readonly viewAllBookingsLink: Locator;

  constructor(page: Page) {
    super(page, 'HelpTabDashboardPage');
    this.heading = page.getByRole('heading', { name: /operations overview|dashboard/i });
    this.navDashboard = page.getByRole('link', { name: /^dashboard$/i });
    this.navBookings = page.getByRole('link', { name: /^bookings$/i });
    this.navTechnicians = page.getByRole('link', { name: /^technicians$/i });
    this.navCustomers = page.getByRole('link', { name: /^customers$/i });
    this.navCategories = page.getByRole('link', { name: /^categories$/i });
    this.navServices = page.getByRole('link', { name: /^services$/i });
    this.navServiceAreas = page.getByRole('link', { name: /^service areas$/i });
    this.navPayments = page.getByRole('link', { name: /^payments$/i });
    this.navPricingRules = page.getByRole('link', { name: /^pricing rules$/i });
    this.navCoupons = page.getByRole('link', { name: /^coupons$/i });
    this.navReports = page.getByRole('link', { name: /^reports$/i });
    this.viewAllBookingsLink = page.getByRole('link', { name: /view all/i });
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.waitForVisible(this.heading);
  }
}
