import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class CategoryManagementPage extends BasePage {
  readonly addCategoryButton: Locator;
  readonly categoryNameInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, 'CategoryManagementPage');
    this.addCategoryButton = page.getByRole('button', { name: /add category/i });
    this.categoryNameInput = page.getByLabel(/category name/i);
    this.saveButton = page.getByRole('button', { name: /save/i });
  }

  async open(): Promise<void> {
    await this.goto('/categories');
  }

  async createCategory(name: string): Promise<void> {
    await this.click(this.addCategoryButton);
    await this.fill(this.categoryNameInput, name);
    await this.click(this.saveButton);
  }

  categoryRow(name: string): Locator {
    return this.page.getByRole('row', { name: new RegExp(name, 'i') });
  }
}
