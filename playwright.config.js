import process from "node:process";
import { defineConfig } from "@playwright/test";

const baseURL = process.env.RUNES_E2E_BASE_URL || "http://127.0.0.1:15173";
if (new URL(baseURL).hostname !== "127.0.0.1") {
  throw new Error("Les tests E2E utilisent uniquement l'environnement local dédié.");
}

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "**/*.spec.js",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60000,
  expect: { timeout: 10000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    browserName: "chromium",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: process.env.RUNES_E2E_BROWSER_PATH
      ? { executablePath: process.env.RUNES_E2E_BROWSER_PATH }
      : {},
  },
  projects: [
    { name: "ordinateur", use: { viewport: { width: 1280, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
