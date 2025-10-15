import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    headless: true,                  
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry',         
    video: 'retain-on-failure',       
    screenshot: 'only-on-failure'     
  },
  reporter: [['html', { outputFolder: 'playwright-report' }]]
})
