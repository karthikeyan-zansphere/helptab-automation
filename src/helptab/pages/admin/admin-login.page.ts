import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class HelpTabAdminLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly showPasswordButton: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    super(page, 'HelpTabAdminLoginPage');
    this.usernameInput = page.getByRole('textbox', { name: /email address|username|email/i }).or(page.getByTestId('admin-username'));
    this.passwordInput = page.getByRole('textbox', { name: /^password$/i }).or(page.getByTestId('admin-password'));
    this.showPasswordButton = page.getByRole('button', { name: /show password|hide password/i });
    this.submitButton = page.getByRole('button', { name: /sign in|login/i });
    this.errorAlert = page.getByRole('alert');
  }

  async open(): Promise<void> {
    this.logger.info('Navigating to /login');
    await this.page.goto('/login', { waitUntil: 'networkidle' });
    await this.waitForVisible(this.submitButton);
  }

  async login(username: string, password: string): Promise<void> {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitButton);
  }
}
