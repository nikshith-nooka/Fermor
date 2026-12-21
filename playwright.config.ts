import { defineConfig, devices, type Project } from "@playwright/test";

// End-to-end tests against the built site served by `wrangler dev` (same 404 handling and headers as live).
// Run `npm run build` first. E2E_BROWSERS picks the browsers: chromium (default), webkit, firefox, comma-separated.
const PORT = 8788;

const DEVICES = {
  "iphone-se": devices["iPhone SE"],
  "iphone-15": devices["iPhone 15"],
  "pixel-7": devices["Pixel 7"],
  "galaxy-s24": devices["Galaxy S24"],
  ipad: devices["iPad (gen 7)"],
  "ipad-landscape": devices["iPad (gen 7) landscape"],
  "1366x768": { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 768 } },
  "1920x1080": { ...devices["Desktop Chrome"], viewport: { width: 1920, height: 1080 } },
  "2560x1440": { ...devices["Desktop Chrome"], viewport: { width: 2560, height: 1440 } },
};

const projects: Project[] = [];
for (const browserName of (process.env.E2E_BROWSERS ?? "chromium").split(",")) {
  for (const [name, d] of Object.entries(DEVICES)) {
    // Firefox has no mobile emulation: it runs the three desktop sizes only.
    if (browserName === "firefox" && d.isMobile) continue;
    projects.push({ name: `${browserName}-${name}`, use: { ...d, browserName: browserName as "chromium" } });
  }
}

export default defineConfig({
  testDir: "e2e",
  retries: 0, // a flaky test should fail loudly, not pass on a second try
  reporter: [["list"], ["junit", { outputFile: "results/e2e-junit.xml" }]],
  // Visual baselines are Linux (CI) screenshots: a missing one is written instead of failing, so CI can create it.
  updateSnapshots: "missing",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  snapshotPathTemplate: "e2e/__screenshots__/{arg}-{projectName}{ext}",
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: "retain-on-failure" },
  projects,
  webServer: {
    command: `npx wrangler dev --port ${PORT} --ip 127.0.0.1`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
  },
});
