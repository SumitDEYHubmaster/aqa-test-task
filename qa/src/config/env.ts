export interface AppConfig {
  baseURL: string;
  apiURL: string;
}

const DEFAULT_BASE_URL = 'http://127.0.0.1:8080';

let cachedConfig: AppConfig | undefined;

function trimTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '');
}

export function getAppConfig(): AppConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const baseURL = trimTrailingSlashes(process.env.BASE_URL ?? DEFAULT_BASE_URL);
  const apiURL = `${trimTrailingSlashes(process.env.API_URL ?? `${baseURL}/api/v1`)}/`;

  cachedConfig = {
    baseURL,
    apiURL,
  };

  return cachedConfig;
}
