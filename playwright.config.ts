import { defineConfig, devices } from "@playwright/test";

// End-to-end tests against the built site served by `wrangler dev` (same 404 handling and headers as live).
// Run `npm run build` first.
const PORT = 8788;

export default defineConfig({
  testDir: "e2e",
  retries: 0, // a flaky test should fail loudly, not pass on a second try
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx wrangler dev --port ${PORT} --ip 127.0.0.1`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
  },
});
