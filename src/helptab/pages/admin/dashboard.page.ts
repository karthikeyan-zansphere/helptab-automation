import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class HelpTabDashboardPage extends BasePage {
  readonly heading: Locator;
  readonly navServiceAreas: Locator;
  readonly navCategories: Locator;
  readonly navSubcategories: Locator;
  readonly navServices: Locator;
  readonly navTechnicians: Locator;
  readonly navBookings: Locator;
  readonly navAssignments: Locator;
  readonly navPayments: Locator;

  constructor(page: Page) {
    super(page, 'HelpTabDashboardPage');
    this.heading = page.getByRole('heading', { name: /dashboard/i });
    this.navServiceAreas = page.getByRole('link', { name: /service areas/i });
    this.navCategories = page.getByRole('link', { name: /^categories$/i });
    this.navSubcategories = page.getByRole('link', { name: /subcategories/i });
    this.navServices = page.getByRole('link', { name: /^services$/i });
    this.navTechnicians = page.getByRole('link', { name: /technicians/i });
    this.navBookings = page.getByRole('link', { name: /bookings/i });
    this.navAssignments = page.getByRole('link', { name: /assignments/i });
    this.navPayments = page.getByRole('link', { name: /payments/i });
  }

  async open(): Promise<void> {
    await this.goto('/dashboard');
    await this.waitForVisible(this.heading);
  }
}
