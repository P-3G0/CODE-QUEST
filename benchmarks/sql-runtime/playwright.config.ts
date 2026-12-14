import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "benchmark.spec.ts",
  fullyParallel: false,
  workers: 1,
  timeout: 180_000,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4174",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "benchmark-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "benchmark-mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run dev:sql-benchmark",
    url: "http://127.0.0.1:4174",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});