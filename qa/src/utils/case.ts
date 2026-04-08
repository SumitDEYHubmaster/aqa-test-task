function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Object.prototype.toString.call(value) === '[object Object]';
}

function toCamelKey(key: string): string {
  return key.replace(/_([a-z0-9])/g, (_, character: string) => character.toUpperCase());
}

function toSnakeKey(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/-/g, '_')
    .toLowerCase();
}

export function keysToCamelCase<T>(value: unknown): T {
  if (Array.isArray(value)) {
    return value.map((entry) => keysToCamelCase(entry)) as T;
  }

  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [toCamelKey(key), keysToCamelCase(nestedValue)]),
    ) as T;
  }

  return value as T;
}

export function keysToSnakeCase<T>(value: T): unknown {
  if (Array.isArray(value)) {
    return value.map((entry) => keysToSnakeCase(entry));
  }

  if (value instanceof Date) {
    return value;
  }

  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [toSnakeKey(key), keysToSnakeCase(nestedValue)]),
    );
  }

  return value;
}
