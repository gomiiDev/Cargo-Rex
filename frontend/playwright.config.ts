import { defineConfig, devices } from '@playwright/test';

/**
 * Pruebas de extremo a extremo contra el backend real, con la base cargorex_e2e en el puerto 8081.
 * Arranca el backend (vaciando esa base) y la aplicación en el puerto 4300, con su propio proxy.
 * NAVEGADOR=msedge usa el Edge instalado en lugar del Chromium de Playwright.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env['CI'],
  reporter: [['list']],
  timeout: 60_000,
  use: {
    baseURL: 'http://localhost:4300',
    locale: 'es-EC',
    timezoneId: 'America/Guayaquil',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'escritorio',
      use: {
        ...devices['Desktop Chrome'],
        channel: process.env['NAVEGADOR'] || undefined,
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: [
    {
      command: 'node e2e/backend.mjs',
      url: 'http://localhost:8081/actuator/health',
      timeout: 240_000,
      reuseExistingServer: false,
      stdout: 'ignore',
    },
    {
      command: 'npx ng serve --port 4300 --proxy-config proxy.e2e.json',
      url: 'http://localhost:4300',
      timeout: 180_000,
      reuseExistingServer: false,
    },
  ],
});
