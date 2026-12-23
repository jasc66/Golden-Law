import { defineConfig, devices } from "@playwright/test";

/** Pruebas de extremo a extremo con axe. Requieren `npm run build` antes. En CI corren en GitHub Actions. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: "http://localhost:3000", trace: "retain-on-failure" },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"] } },
    { name: "movil-320", use: { ...devices["Desktop Chrome"], viewport: { width: 320, height: 640 } } },
  ],
  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // Sin canales reales: el formulario responde en modo demo.
    env: { CONTACT_DEMO_MODE: "true" },
  },
});
