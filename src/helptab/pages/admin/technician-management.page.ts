import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class TechnicianManagementPage extends BasePage {
  readonly searchInput: Locator;
  readonly approveButton: Locator;

  constructor(page: Page) {
    super(page, 'TechnicianManagementPage');
    this.searchInput = page.getByPlaceholder(/search technician/i).or(page.getByLabel(/search/i));
    this.approveButton = page.getByRole('button', { name: /approve/i });
  }

  async open(): Promise<void> {
    await this.goto('/technicians');
  }

  technicianRow(identifier: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(identifier, 'i') });
  }

  async approveTechnician(identifier: string): Promise<void> {
    const row = this.technicianRow(identifier);
    await this.click(row.getByRole('button', { name: /approve/i }));
  }
}
