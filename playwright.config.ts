import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);
// CI downloads Chromium. Locally, the installed Chrome is used instead.
const channel = isCI ? undefined : "chrome";

/** Browser tests run against the built site, so run `npm run build` first. */
export default defineConfig({
  testDir: "e2e",
  testMatch: "*.e2e.ts",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 2 : 4,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:4173",
    contextOptions: { reducedMotion: "reduce" },
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "phone", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: {
    command: "node e2e/server.mjs",
    url: "http://localhost:4173",
    reuseExistingServer: !isCI,
  },
});
