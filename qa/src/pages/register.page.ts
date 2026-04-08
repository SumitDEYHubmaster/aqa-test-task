import { expect, type Page } from '@playwright/test';

import type { UserCredentials } from '../types/vikunja';

export class RegisterPage {
  constructor(private readonly page: Page) {}

  private get form() {
    return this.page.locator('#registerform');
  }

  async goto(): Promise<void> {
    await this.page.goto('/register');
    await expect(this.form).toBeVisible();
  }

  async register(credentials: UserCredentials): Promise<void> {
    await this.page.locator('#username').fill(credentials.username);
    await this.page.locator('#email').fill(credentials.email);
    await this.page.locator('#password').fill(credentials.password);
    await this.form.evaluate((form: HTMLFormElement) => form.requestSubmit());
  }
}
