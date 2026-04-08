import { expect, test } from '../../src/fixtures/test';
import { seedAuthToken } from '../../src/utils/auth';
import { buildTitle, buildUserCredentials } from '../../src/utils/test-data';

test.describe('Task CRUD', () => {
  test('covers task CRUD with a combined UI and API workflow', async ({
    apiClient,
    page,
    projectPage,
    taskDetailPage,
  }) => {
    const user = buildUserCredentials('task-crud');

    await apiClient.registerUser(user);
    const token = await apiClient.login(user);
    const authenticatedApi = apiClient.withToken(token);

    const project = await authenticatedApi.createProject(buildTitle('Task CRUD project'));
    const apiSeedTaskTitle = buildTitle('Read seeded via API');
    await authenticatedApi.createTask(project.id, apiSeedTaskTitle);

    await seedAuthToken(page, token);
    await projectPage.goto(project.id, project.title);

    await projectPage.expectTaskVisible(apiSeedTaskTitle);

    const createdViaUiTitle = buildTitle('Create via UI');
    await projectPage.addTask(createdViaUiTitle);

    const createdTask = await authenticatedApi.requireTaskByTitle(project.id, createdViaUiTitle);
    expect(createdTask.title).toBe(createdViaUiTitle);

    await projectPage.openTask(createdViaUiTitle);
    await taskDetailPage.expectLoaded(createdViaUiTitle);

    const updatedTitle = buildTitle('Update via UI');
    await taskDetailPage.renameTask(updatedTitle);

    const updatedTask = await authenticatedApi.getTask(createdTask.id);
    expect(updatedTask.title).toBe(updatedTitle);

    await taskDetailPage.goBackToProject();
    await projectPage.expectLoaded(project.title);
    await projectPage.expectTaskVisible(updatedTitle);

    await authenticatedApi.deleteTask(createdTask.id);

    await page.reload();
    await projectPage.expectLoaded(project.title);
    await projectPage.expectTaskNotVisible(updatedTitle);

    const deletedTask = await authenticatedApi.findTaskByTitle(project.id, updatedTitle);
    expect(deletedTask).toBeUndefined();
  });
});
