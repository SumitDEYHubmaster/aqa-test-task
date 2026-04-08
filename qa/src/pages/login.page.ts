import { expect, type Page } from '@playwright/test';

import type { UserCredentials } from '../types/vikunja';

export class LoginPage {
  constructor(private readonly page: Page) {}

  private get form() {
    return this.page.locator('#loginform');
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
    await expect(this.form).toBeVisible();
  }

  async login(credentials: Pick<UserCredentials, 'username' | 'password'>): Promise<void> {
    await this.page.locator('#username').fill(credentials.username);
    await this.page.locator('#password').fill(credentials.password);
    await this.form.evaluate((form: HTMLFormElement) => form.requestSubmit());
  }
}
