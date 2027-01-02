// @ts-check
import { defineConfig, devices } from '@playwright/test';
import {Env} from './envConfig';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // workers: process.env.CI ? 2 : 1,
  workers: 1,
  reporter: [['html'],['list']],

  expect:{
    timeout:10 * 1000
  },
  
  use: {
    navigationTimeout: 20 * 1000,
    actionTimeout : 15 * 1000,
    baseURL: Env.baseUrl,
    trace: process.env.CI ? 'retain-on-failure':'off',
    screenshot: process.env.CI ? 'only-on-failure' : 'off',
    video: process.env.CI ? 'retain-on-failure' : 'off',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'ui',
      testMatch :'ui/specs/**/*.spec.js',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'api',
      testMatch : 'api/specs/**/*.spec.js'
    }
  ]
});

