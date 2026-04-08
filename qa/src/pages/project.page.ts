import { expect, type Locator, type Page } from '@playwright/test';

export class ProjectPage {
  constructor(private readonly page: Page) {}

  private get projectTitle() {
    return this.page.locator('.project-title');
  }

  private get addTaskTextarea() {
    return this.page.locator('textarea.add-task-textarea').first();
  }

  private taskLink(title: string): Locator {
    return this.page.locator('a.task-link', { hasText: title });
  }

  async goto(projectId: number, title?: string): Promise<void> {
    await this.page.goto(`/projects/${projectId}`);
    await expect(this.page).toHaveURL(new RegExp(`/projects/${projectId}(?:/\\d+)?(?:\\?.*)?$`));

    if (title) {
      await this.expectLoaded(title);
      return;
    }

    await expect(this.addTaskTextarea).toBeVisible();
  }

  async expectLoaded(title: string): Promise<void> {
    await expect(this.projectTitle).toHaveText(title);
    await expect(this.addTaskTextarea).toBeVisible();
  }

  async addTask(title: string): Promise<void> {
    const createRequest = this.page.waitForResponse((response) => {
      return (
        response.request().method() === 'PUT' &&
        /\/api\/v1\/projects\/\d+\/tasks$/.test(response.url()) &&
        response.ok()
      );
    });

    await this.addTaskTextarea.fill(title);
    await this.addTaskTextarea.press('Enter');

    await createRequest;
    await this.expectTaskVisible(title);
  }

  async openTask(title: string): Promise<void> {
    await this.taskLink(title).first().click();
    await expect(this.page).toHaveURL(/\/tasks\/\d+(?:\?.*)?$/);
  }

  async expectTaskVisible(title: string): Promise<void> {
    await expect(this.taskLink(title).first()).toBeVisible();
  }

  async expectTaskNotVisible(title: string): Promise<void> {
    await expect(this.taskLink(title)).toHaveCount(0);
  }
}
