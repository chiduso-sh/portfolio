import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  use: { baseURL: "http://localhost:3000" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    // Auth.js needs a secret to render /admin; tests never sign in.
    // An invalid DATABASE_URL keeps tests off any real database and exercises the error fallback.
    env: { AUTH_SECRET: "e2e-only", AUTH_TRUST_HOST: "true", DATABASE_URL: "invalid" },
  },
});
