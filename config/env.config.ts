import dotenv from 'dotenv';

dotenv.config();

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  BASE_URL: process.env.BASE_URL || requireEnv('BASE_URL'),
  DASHBOARD_URL: requireEnv('DASHBOARD_URL'),
  USERNAME: requireEnv('ORANGE_USERNAME'),
  PASSWORD: requireEnv('ORANGE_PASSWORD'),
};