const { defineConfig } = require('@playwright/test');
const path = require('node:path');

const raiz = __dirname;

module.exports = defineConfig({
  testDir: './e2e',
  timeout: 45000,
  expect: { timeout: 8000 },
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:3699',
    // Usa el Chrome instalado en la PC (no descarga navegadores de Playwright)
    channel: 'chrome',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: [
    {
      command: 'node src/server.js',
      cwd: path.resolve(raiz, '../apiPrueba'),
      url: 'http://localhost:8520/buscarPeriodo.json',
      reuseExistingServer: true,
      timeout: 30000,
    },
    {
      command: 'node src/server.js',
      cwd: path.resolve(raiz, '../server'),
      url: 'http://localhost:9633/api/salud',
      reuseExistingServer: true,
      timeout: 30000,
    },
    {
      command: 'npm run build && npm run preview',
      cwd: raiz,
      url: 'http://localhost:3699/',
      reuseExistingServer: true,
      timeout: 90000,
    },
  ],
});
