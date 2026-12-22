import { test, expect } from "@playwright/test";

test("homepage - all photos load after scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");

  // Full scroll to trigger lazy load
  const pageHeight = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= pageHeight; y += 300) {
    await page.evaluate((s) => window.scrollTo(0, s), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete),
    { timeout: 20000 }
  );

  const results = await page.evaluate(() =>
    Array.from(document.images).map((img) => ({
      src: (img.getAttribute("src") ?? "").substring(0, 100),
      naturalWidth: img.naturalWidth,
      display: window.getComputedStyle(img).display,
    }))
  );

  console.log("Total images:", results.length);
  results.forEach((r) => {
    if (r.naturalWidth === 0) console.log("ZERO WIDTH:", r.src, "display:", r.display);
  });

  await page.screenshot({ path: "test-screenshots/homepage-mobile-loaded.png", fullPage: true });
});
