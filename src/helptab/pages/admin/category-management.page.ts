import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../../../shared/pages/base.page.js';

export class CategoryManagementPage extends BasePage {
  readonly heading: Locator;
  readonly newCategoryButton: Locator;
  readonly nameInput: Locator;
  readonly iconUrlInput: Locator;
  readonly sortOrderInput: Locator;
  readonly activeCheckbox: Locator;
  readonly createCategoryButton: Locator;
  readonly createAndAddSubcategoryButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page, 'CategoryManagementPage');
    this.heading = page.getByRole('heading', { name: /categories/i });
    this.newCategoryButton = page.getByRole('button', { name: /new category|add category/i });
    this.nameInput = page.getByLabel(/^name$/i);
    this.iconUrlInput = page.getByLabel(/icon url/i);
    this.sortOrderInput = page.getByLabel(/sort order/i);
    this.activeCheckbox = page.getByLabel(/^active$/i);
    this.createCategoryButton = page.getByRole('button', { name: /^create category$/i });
    this.createAndAddSubcategoryButton = page.getByRole('button', { name: /create & add subcategory/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
  }

  async open(): Promise<void> {
    await this.goto('/categories');
    await this.waitForVisible(this.heading);
  }

  async createCategory(name: string): Promise<void> {
    await this.click(this.newCategoryButton);
    await this.fill(this.nameInput, name);
    await this.click(this.createCategoryButton);
  }

  categoryCard(name: string): Locator {
    return this.page.locator('div').filter({ hasText: new RegExp(name, 'i') }).first();
  }
}
