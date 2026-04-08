export interface UserCredentials {
  username: string;
  email: string;
  password: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  name?: string;
  [key: string]: unknown;
}

export interface AuthTokenResponse {
  token: string;
}

export interface ProjectView {
  id: number;
  title: string;
  viewKind: string;
  [key: string]: unknown;
}

export interface Project {
  id: number;
  title: string;
  description?: string;
  views?: ProjectView[];
  [key: string]: unknown;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  done: boolean;
  identifier?: string;
  index?: number;
  projectId: number;
  position?: number;
  [key: string]: unknown;
}

export interface ApiMessage {
  message: string;
  code?: number;
}
