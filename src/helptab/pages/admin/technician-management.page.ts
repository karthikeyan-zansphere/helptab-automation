import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class TechnicianManagementPage extends BasePage {
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly verificationFilter: Locator;
  readonly availabilityFilter: Locator;
  readonly newTechnicianButton: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly createTechnicianButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'TechnicianManagementPage');
    this.heading = page.getByRole('heading', { name: /^technicians$/i });
    this.searchInput = page.getByPlaceholder(/search technicians/i).or(page.getByLabel(/search/i));
    this.verificationFilter = page.getByRole('combobox').nth(0);
    this.availabilityFilter = page.getByRole('combobox').nth(1);
    this.newTechnicianButton = page.getByRole('button', { name: /new technician/i });
    this.fullNameInput = page.getByPlaceholder('John Doe').or(page.getByLabel(/full name/i));
    this.emailInput = page.getByPlaceholder('john@example.com').or(page.getByLabel(/email address/i));
    this.phoneInput = page.getByPlaceholder('+919876543210').or(page.getByLabel(/phone number/i));
    this.createTechnicianButton = page.getByRole('button', { name: /create technician/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/technicians');
    await this.waitForVisible(this.heading);
  }

  technicianRow(identifier: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(identifier, 'i') });
  }

  async toggleSuspend(identifier: string): Promise<void> {
    const row = this.technicianRow(identifier);
    await this.click(row.getByRole('button', { name: /suspend|activate/i }));
  }
}
