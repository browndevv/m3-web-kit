import { mkdtempSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig, devices } from "@playwright/test";

const channel = process.env.PLAYWRIGHT_CHANNEL;

function firefoxLaunchEnv() {
  if (process.platform !== "darwin") return undefined;
  const home =
    process.env.CFFIXED_USER_HOME ||
    mkdtempSync(join(tmpdir(), "m3-firefox-home-"));
  mkdirSync(join(home, "Library", "Application Support"), { recursive: true });
  mkdirSync(join(home, "Library", "Caches"), { recursive: true });
  return { ...process.env, CFFIXED_USER_HOME: home };
}

const firefoxEnv = firefoxLaunchEnv();

export default defineConfig({
  testDir: "./test",
  fullyParallel: true,
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    },
  },
  use: {
    baseURL: "http://127.0.0.1:4173",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(channel ? { channel } : {}),
      },
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        ...(firefoxEnv ? { launchOptions: { env: firefoxEnv } } : {}),
      },
      testIgnore: /screenshots\.spec\.js/,
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
      testIgnore: /screenshots\.spec\.js/,
    },
  ],
  webServer: {
    command: "npm run dev -- --port 4173 --strictPort --bypass-lock",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
  },
});
