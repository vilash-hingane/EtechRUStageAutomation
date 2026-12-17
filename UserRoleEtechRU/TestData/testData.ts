import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import configuration from './testData.json';

export interface CourseDefinition {
  id: number;
  title: string;
  category: string;
}

export interface TestUser {
  username: string;
  password: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readLocalUsers(): Record<string, TestUser> {
  const credentialsPath = path.resolve(
    __dirname,
    'testData.local.json',
  );
  if (!existsSync(credentialsPath)) {
    return {};
  }

  const parsed: unknown = JSON.parse(readFileSync(credentialsPath, 'utf8'));
  if (!isRecord(parsed) || !isRecord(parsed.users)) {
    throw new Error(
      'Invalid testData.local.json: expected a "users" object.',
    );
  }

  const users: Record<string, TestUser> = {};
  for (const [key, value] of Object.entries(parsed.users)) {
    if (
      !isRecord(value) ||
      typeof value.username !== 'string' ||
      typeof value.password !== 'string'
    ) {
      throw new Error(
        `Invalid testData.local.json entry "${key}": username and password must be strings.`,
      );
    }

    users[key] = { username: value.username, password: value.password };
  }
  return users;
}

const localUsers = readLocalUsers();
const users: Record<string, TestUser> = {};
for (const configuredUser of configuration.users) {
  const localUser = localUsers[configuredUser.key];
  users[configuredUser.key] = {
    username:
      localUser?.username || process.env[configuredUser.usernameEnv] || '',
    password:
      localUser?.password || process.env[configuredUser.passwordEnv] || '',
  };
}

const currentDate = new Date();
const today = [
  currentDate.getFullYear(),
  String(currentDate.getMonth() + 1).padStart(2, '0'),
  String(currentDate.getDate()).padStart(2, '0'),
].join('-');

const endDate =
  configuration.report.endDate === 'today'
    ? today
    : configuration.report.endDate;

export const testData = {
  baseURL: configuration.baseURL,
  users,
  courseCatalog: configuration.courseCatalog satisfies readonly CourseDefinition[],
  courses: configuration.courses,
  category: configuration.category,
  report: {
    ...configuration.report,
    endDate,
  },
  navigation: configuration.navigation,
  challengeTabs: configuration.challengeTabs,
};
