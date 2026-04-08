import type { APIRequestContext, APIResponse } from '@playwright/test';

import { keysToCamelCase, keysToSnakeCase } from '../utils/case';
import type {
  ApiMessage,
  AuthTokenResponse,
  Project,
  Task,
  User,
  UserCredentials,
} from '../types/vikunja';

type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type QueryParams = Record<string, string | number | boolean>;

export class VikunjaApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly token?: string,
  ) {}

  withToken(token: string): VikunjaApiClient {
    return new VikunjaApiClient(this.request, token);
  }

  async registerUser(credentials: UserCredentials): Promise<User> {
    return this.send<User>('POST', 'register', {
      ...credentials,
      language: 'en',
    });
  }

  async login(credentials: Pick<UserCredentials, 'username' | 'password'>): Promise<string> {
    const response = await this.send<AuthTokenResponse>('POST', 'login', {
      ...credentials,
      longToken: true,
    });

    return response.token;
  }

  async createProject(title: string): Promise<Project> {
    return this.send<Project>('PUT', 'projects', { title });
  }

  async createTask(projectId: number, title: string): Promise<Task> {
    return this.send<Task>('PUT', `projects/${projectId}/tasks`, { title });
  }

  async getTask(taskId: number): Promise<Task> {
    return this.send<Task>('GET', `tasks/${taskId}`);
  }

  async updateTask(taskId: number, patch: Partial<Task>): Promise<Task> {
    const currentTask = await this.getTask(taskId);

    return this.send<Task>('POST', `tasks/${taskId}`, {
      ...currentTask,
      ...patch,
      id: taskId,
    });
  }

  async deleteTask(taskId: number): Promise<ApiMessage> {
    return this.send<ApiMessage>('DELETE', `tasks/${taskId}`);
  }

  async getTasks(search?: string): Promise<Task[]> {
    return this.send<Task[]>('GET', 'tasks', undefined, search ? { s: search } : undefined);
  }

  async findTaskByTitle(projectId: number, title: string): Promise<Task | undefined> {
    const tasks = await this.getTasks(title);
    return tasks.find((task) => task.projectId === projectId && task.title === title);
  }

  async requireTaskByTitle(projectId: number, title: string): Promise<Task> {
    const task = await this.findTaskByTitle(projectId, title);

    if (!task) {
      throw new Error(`Task "${title}" was not found in project ${projectId}.`);
    }

    return task;
  }

  private async send<T>(
    method: RequestMethod,
    path: string,
    body?: unknown,
    params?: QueryParams,
  ): Promise<T> {
    const response = await this.request.fetch(path, {
      method,
      headers: this.token
        ? {
            Authorization: `Bearer ${this.token}`,
          }
        : undefined,
      data: body === undefined ? undefined : keysToSnakeCase(body),
      params: params ? new URLSearchParams(Object.entries(params).map(([key, value]) => [key, String(value)])) : undefined,
    });

    if (!response.ok()) {
      await this.throwForBadResponse(method, path, response);
    }

    if (response.status() === 204) {
      return undefined as T;
    }

    const contentType = response.headers()['content-type'] ?? '';

    if (!contentType.includes('application/json')) {
      return undefined as T;
    }

    const data = await response.json();
    return keysToCamelCase<T>(data);
  }

  private async throwForBadResponse(method: RequestMethod, path: string, response: APIResponse): Promise<never> {
    let responseBody = '';

    try {
      responseBody = JSON.stringify(await response.json());
    } catch {
      responseBody = await response.text();
    }

    throw new Error(
      `Vikunja API ${method} ${path} failed with ${response.status()} ${response.statusText()}: ${responseBody}`,
    );
  }
}
