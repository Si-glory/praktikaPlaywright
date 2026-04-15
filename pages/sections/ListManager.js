import { expect } from '@playwright/test';

export class ListManager {
  constructor(page) {
    this.page = page;

    this.addListInput = page.locator('#addlist');
    this.addCategoryInput = page.locator('#addcategory');

    this.listItems = page.locator('#lists li.normallist');
    this.categoryItems = page.locator('#lists li.category');
  }


  listRow(name) {
    return this.page
      .locator('#lists li.normallist')
      .filter({
        has: this.page.locator('.listname', {
          hasText: new RegExp(`^${name}\\s*\\(\\d+/\\d+\\)$`)
        })
      })
      .first();
      const listA = app.listManager.listRow('A');
  }

 
  categoryRow(name) {
    return this.page
      .locator('#lists li.category')
      .filter({
        has: this.page.locator('.categoryname', {
          hasText: new RegExp(`^${name}$`)
        })
      })
      .first();
  }

  async createList(name) {
    await this.addListInput.fill(name);
    await this.addListInput.press('Enter');
  }

  async openList(name) {
    const row = this.listRow(name);
    await row.scrollIntoViewIfNeeded();
    await row.click();
  }

  async renameList(oldName, newName) {
    const row = this.listRow(oldName);

    await row.hover();
    await row.locator('.editlist').click();

    const input = this.page.locator('#renamelist');
    await input.fill(newName);
    await input.press('Enter');
  }

  async deleteList(name) {
    const row = this.listRow(name);

    await row.hover();
    await row.locator('.deletelist').click();

    await this.page.getByRole('button', { name: 'Yes' }).click();
  }

  async createCategory(name) {
    await this.addCategoryInput.fill(name);
    await this.addCategoryInput.press('Enter');
  }

  async moveListToCategory(listName, categoryName) {
    const list = this.listRow(listName);
    const category = this.categoryRow(categoryName);

    await list.dragTo(category, { force: true });
  }

  async expectListVisible(name) {
    await expect(this.listRow(name)).toBeVisible();
  }

  async expectListMissing(name) {
    await expect(this.listRow(name)).toHaveCount(0);
  }

  async expectCategoryVisible(name) {
    await expect(this.categoryRow(name)).toBeVisible();
  }

  async expectListInsideCategory(listName, categoryName) {
    const category = this.categoryRow(categoryName);
    await expect(category).toContainText(listName);
  }
}

