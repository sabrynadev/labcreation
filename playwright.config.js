import { defineConfig } from '@playwright/test'

const port = Number(process.env.LAB_TEST_PORT) || 4178
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: './tests',
  workers: 2,
  reporter: 'list',
  use: {
    baseURL,
    viewport: { width: 1440, height: 950 },
    launchOptions: process.env.LAB_CHROME ? { executablePath: process.env.LAB_CHROME } : {},
  },
  webServer: {
    command: 'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port ' + port + ' --strictPort',
    url: baseURL,
    reuseExistingServer: true,
  },
})
