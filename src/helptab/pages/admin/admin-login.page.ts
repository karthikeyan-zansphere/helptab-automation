import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class HelpTabAdminLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    super(page, 'HelpTabAdminLoginPage');
    this.usernameInput = page.getByLabel(/username|email/i).or(page.getByTestId('admin-username'));
    this.passwordInput = page.getByLabel(/password/i).or(page.getByTestId('admin-password'));
    this.submitButton = page.getByRole('button', { name: /sign in|login/i });
    this.errorAlert = page.getByRole('alert');
  }

  async open(): Promise<void> {
    await this.goto('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitButton);
  }
}
