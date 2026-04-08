import type { Page } from '@playwright/test';

export async function seedAuthToken(page: Page, token: string): Promise<void> {
  await page.addInitScript((authToken: string) => {
    window.localStorage.setItem('token', authToken);
  }, token);
}
