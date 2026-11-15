// Captures a screenshot of every live project into public/projects/<slug>.jpg.
// Re-run whenever a project's site changes: `npm run screenshots`.
import { chromium } from "@playwright/test";
import { projects } from "../src/content/profile.ts";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

for (const { slug, live } of projects) {
  if (!live) continue;
  // Some backends sleep on free tiers, so give the first load time to wake them.
  await page.goto(live, { waitUntil: "networkidle", timeout: 90_000 });
  await page.screenshot({ path: `public/projects/${slug}.jpg`, type: "jpeg", quality: 80 });
  console.log(`✓ ${slug}`);
}

await browser.close();
