import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class SubcategoryManagementPage extends BasePage {
  readonly addSubcategoryButton: Locator;
  readonly subcategoryNameInput: Locator;
  readonly categorySelect: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, 'SubcategoryManagementPage');
    this.addSubcategoryButton = page.getByRole('button', { name: /add subcategory/i });
    this.subcategoryNameInput = page.getByLabel(/subcategory name/i);
    this.categorySelect = page.getByLabel(/^category$/i);
    this.saveButton = page.getByRole('button', { name: /save/i });
  }

  async open(): Promise<void> {
    await this.goto('/subcategories');
  }

  async createSubcategory(categoryName: string, subcategoryName: string): Promise<void> {
    await this.click(this.addSubcategoryButton);
    await this.selectOption(this.categorySelect, categoryName);
    await this.fill(this.subcategoryNameInput, subcategoryName);
    await this.click(this.saveButton);
  }
}
