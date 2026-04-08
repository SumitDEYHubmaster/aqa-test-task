import { expect, type Page } from '@playwright/test';

export class TaskDetailPage {
  constructor(private readonly page: Page) {}

  private get titleEditor() {
    return this.page.locator('h1.title.input');
  }

  private get backButton() {
    return this.page.locator('.back-button');
  }

  async expectLoaded(title: string): Promise<void> {
    await expect(this.titleEditor).toHaveText(title);
  }

  async renameTask(newTitle: string): Promise<void> {
    const updateRequest = this.page.waitForResponse((response) => {
      return (
        response.request().method() === 'POST' &&
        /\/api\/v1\/tasks\/\d+$/.test(response.url()) &&
        response.ok()
      );
    });

    await this.titleEditor.evaluate((element, value) => {
      const editable = element as HTMLElement;
      editable.focus();
      editable.textContent = value as string;
      editable.dispatchEvent(new Event('input', { bubbles: true }));
      editable.blur();
    }, newTitle);

    await updateRequest;
    await expect(this.titleEditor).toHaveText(newTitle);
  }

  async goBackToProject(): Promise<void> {
    await this.backButton.click();
  }
}
