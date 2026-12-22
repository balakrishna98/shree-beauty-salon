import { test } from "@playwright/test";

const pages = [
  { name: "home",        path: "/" },
  { name: "about",       path: "/about" },
  { name: "services",    path: "/services" },
  { name: "gallery",     path: "/gallery" },
  { name: "contact",     path: "/contact" },
  { name: "appointment", path: "/appointment" },
  { name: "price-list",  path: "/price-list" },
];

for (const p of pages) {
  test(`screenshot: ${p.name}`, async ({ page }) => {
    await page.goto(p.path);
    await page.waitForLoadState("domcontentloaded");
    // Scroll to trigger lazy loading
    for (let y = 0; y <= 8000; y += 600) {
      await page.evaluate((s) => window.scrollTo(0, s), y);
      await page.waitForTimeout(80);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.screenshot({
      path: `test-screenshots/deploy-${p.name}.png`,
      fullPage: true,
    });
  });
}
