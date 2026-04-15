import { expect } from '@playwright/test';

export class ListSection {
  constructor(page) {
    this.page = page;

    this.addListButton = page.locator('#addlist');
    this.addCategoryButton = page.locator('#adddivider');
    this.inlineEditorInput = page.locator('#updatebox');
  }

  listRow(name) {
    return this.page
      .locator('li.normallist')
      .filter({
        has: this.page.locator('.listname', { hasText: name })
      })
      .first();
  }

  listName(name) {
    return this.listRow(name).locator('.listname');
  }

  category(name) {
    return this.page.locator('#mycategories li', { hasText: name }).first();
  }

  categoryContainer(name) {
    return this.category(name).locator('.categorycontainer');
  }


  async createList(name) {
    await this.addListButton.click();
    await this.inlineEditorInput.waitFor({ state: 'visible' });
    await this.inlineEditorInput.fill(name);
    await this.inlineEditorInput.press('Enter');
  }

  async createCategory(name) {
    await this.addCategoryButton.click();
    await this.inlineEditorInput.waitFor({ state: 'visible' });
    await this.inlineEditorInput.fill(name);
    await this.inlineEditorInput.press('Enter');
  }

  async openList(name) {
    await this.listName(name).click();
  }

  async renameList(oldName, newName) {
    const item = this.listName(oldName);

    await item.dblclick();
    await this.inlineEditorInput.waitFor({ state: 'visible' });
    await this.inlineEditorInput.fill(newName);
    await this.inlineEditorInput.press('Enter');
  }

  async deleteList(name) {
    const row = this.listRow(name);

    await row.hover();
    await row.locator('.delete').click();
  }

  async moveListToCategory(listName, categoryName) {
    const list = this.listRow(listName);
    const category = this.categoryContainer(categoryName);

    await list.dragTo(category, { force: true });
  }


  async expectListVisible(name) {
    await expect(this.listName(name)).toBeVisible();
  }

  async expectListMissing(name) {
    await expect(this.listName(name)).toHaveCount(0);
  }

  async expectCategoryName(name) {
    await expect(this.category(name)).toBeVisible();
  }

  async expectListInsideCategory(listName, categoryName) {
    const category = this.categoryContainer(categoryName);

    await expect(
      category.locator('li.normallist').filter({
        has: this.page.locator('.listname', { hasText: listName })
      })
    ).toHaveCount(1);
  }
}