import { expect, test } from '../../src/fixtures/test';
import { buildUserCredentials } from '../../src/utils/test-data';

test.describe('Authentication', () => {
  test('registers a brand-new user through the UI', async ({ appShell, page, registerPage }) => {
    const user = buildUserCredentials('register');

    await registerPage.goto();
    await registerPage.register(user);

    await expect(page).toHaveURL(/\/(?:\?.*)?$/);
    await appShell.expectSignedInAs(user.username);
  });

  test('logs in an existing user through the UI', async ({ apiClient, appShell, loginPage, page }) => {
    const user = buildUserCredentials('login');

    await apiClient.registerUser(user);

    await loginPage.goto();
    await loginPage.login(user);

    await expect(page).toHaveURL(/\/(?:\?.*)?$/);
    await appShell.expectSignedInAs(user.username);
  });
});
