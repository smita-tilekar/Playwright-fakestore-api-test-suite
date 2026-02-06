import 'dotenv/config';
import { defineConfig } from '@playwright/test';
import { getApiBaseUrl } from './utils/env';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: getApiBaseUrl(),
    extraHTTPHeaders: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  },
});
