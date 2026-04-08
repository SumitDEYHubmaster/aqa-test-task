import { randomUUID } from 'node:crypto';

import type { UserCredentials } from '../types/vikunja';

function uniqueSuffix(): string {
  return `${Date.now()}-${randomUUID().slice(0, 8)}`;
}

export function buildUserCredentials(prefix = 'qa-user'): UserCredentials {
  const rawId = `${prefix}-${uniqueSuffix()}`
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .slice(0, 30);

  return {
    username: rawId,
    email: `${rawId}@example.test`,
    password: `Pw9!${rawId}Aa`,
  };
}

export function buildTitle(label: string): string {
  return `[QA] ${label} ${uniqueSuffix()}`;
}
