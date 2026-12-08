import { defineConfig, devices } from "@playwright/test";

const local = process.env.LOCAL_CHROME
  ? {
      launchOptions: {
        executablePath: "/usr/bin/google-chrome",
        args: ["--no-sandbox"],
      },
    }
  : {};

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:5175", trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], ...local } },
  ],
  webServer: {
    command: "node server.mjs",
    url: "http://127.0.0.1:5175",
    env: { PORT: "5175" },
    reuseExistingServer: false,
    timeout: 15000,
  },
});
