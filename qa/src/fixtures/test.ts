import { test as base } from '@playwright/test';

import { VikunjaApiClient } from '../api/vikunja-api-client';
import { getAppConfig, type AppConfig } from '../config/env';
import { AppShellPage } from '../pages/app-shell.page';
import { LoginPage } from '../pages/login.page';
import { ProjectPage } from '../pages/project.page';
import { RegisterPage } from '../pages/register.page';
import { TaskDetailPage } from '../pages/task-detail.page';

type QaFixtures = {
  appConfig: AppConfig;
  apiClient: VikunjaApiClient;
  appShell: AppShellPage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  projectPage: ProjectPage;
  taskDetailPage: TaskDetailPage;
};

export const test = base.extend<QaFixtures>({
  appConfig: async ({}, use) => {
    await use(getAppConfig());
  },

  apiClient: async ({ playwright, appConfig }, use) => {
    const requestContext = await playwright.request.newContext({
      baseURL: appConfig.apiURL,
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });

    await use(new VikunjaApiClient(requestContext));
    await requestContext.dispose();
  },

  appShell: async ({ page }, use) => {
    await use(new AppShellPage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  projectPage: async ({ page }, use) => {
    await use(new ProjectPage(page));
  },

  taskDetailPage: async ({ page }, use) => {
    await use(new TaskDetailPage(page));
  },
});

export { expect } from '@playwright/test';
