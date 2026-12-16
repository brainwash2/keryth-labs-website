import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3000';

// The Next.js app uses output: 'standalone'. Its server expects static assets
// to be copied into the standalone output before it starts.
const standaloneServerCommand =
  'mkdir -p .next/standalone/.next && ' +
  'cp -R .next/static .next/standalone/.next/static && ' +
  'if [ -d public ]; then cp -R public .next/standalone/public; fi && ' +
  'node .next/standalone/server.js';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'chromium-mobile', use: { ...devices['iPhone 13'], browserName: 'chromium' } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: standaloneServerCommand,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_BUSINESS_EMAIL: 'studio@example.test',
      NEXT_PUBLIC_WHATSAPP_NUMBER: '213555123456',
    },
  },
});
