import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class AssignmentManagementPage extends BasePage {
  readonly technicianSelect: Locator;
  readonly overrideButton: Locator;

  constructor(page: Page) {
    super(page, 'AssignmentManagementPage');
    this.technicianSelect = page.getByLabel(/assign technician|technician/i);
    this.overrideButton = page.getByRole('button', { name: /override|assign/i });
  }

  async open(): Promise<void> {
    await this.goto('/assignments');
  }

  async overrideAssignment(bookingId: string, technicianId: string): Promise<void> {
    const row = this.page.getByRole('row', { name: new RegExp(bookingId, 'i') });
    await this.click(row.getByRole('button', { name: /override|reassign/i }));
    await this.selectOption(this.technicianSelect, technicianId);
    await this.click(this.overrideButton);
  }
}
