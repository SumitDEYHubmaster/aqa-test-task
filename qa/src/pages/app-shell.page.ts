import { expect, type Page } from '@playwright/test';

export class AppShellPage {
  constructor(private readonly page: Page) {}

  private get usernameLabel() {
    return this.page.locator('.username-dropdown-trigger .username');
  }

  private get homeAddTaskTextarea() {
    return this.page.locator('.content textarea.add-task-textarea').first();
  }

  async expectSignedInAs(username: string): Promise<void> {
    await expect(this.usernameLabel).toHaveText(username);
    await expect(this.homeAddTaskTextarea).toBeVisible();
  }
}
