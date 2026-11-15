import { expect, test } from "@playwright/test";
import { profile, projects } from "../src/content/profile";

test("home page shows the profile and every project", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
  for (const project of projects) {
    await expect(page.getByRole("heading", { name: project.name })).toBeAttached();
  }
});

test("project slider scrolls to the next projects", async ({ page }) => {
  await page.goto("/#projects");
  const track = page.locator("#projects ul").first();
  await page.getByRole("button", { name: "Next projects" }).click();
  await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test("contact form reports validation errors from the server", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Name").fill("A");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Message").fill("short");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Tell me your name.")).toBeVisible();
  await expect(page.getByLabel("Email")).toHaveValue("ada@example.com");
});

test("contact form falls back to email when the backend is unavailable", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Name").fill("Ada");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Message").fill("Hello, I have a role for you.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText(`Please email me at ${profile.email}`)).toBeVisible();
});

test("admin inbox asks for sign-in", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.getByRole("button", { name: "Sign in with GitHub" })).toBeVisible();
});
