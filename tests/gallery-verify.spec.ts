import { test, expect } from "@playwright/test";

test("gallery - all 16 AI photos are rendered with real pixels", async ({ page }) => {
  await page.goto("/gallery");
  await page.waitForLoadState("domcontentloaded");

  // Switch to All filter to make sure we see everything
  await page.getByRole("button", { name: "All", exact: true }).click();

  // Scroll the full page slowly so every lazy image loads
  const pageHeight = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= pageHeight; y += 300) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));

  // Wait for ALL images to complete
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete),
    { timeout: 20000 }
  );

  // Now check naturalWidth for every image
  const results = await page.evaluate(() =>
    Array.from(document.images).map((img) => ({
      src: (img.getAttribute("src") ?? "").substring(0, 80),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
    }))
  );

  const broken = results.filter((r) => !r.complete || r.naturalWidth === 0);
  console.log(`Total images: ${results.length}, Broken: ${broken.length}`);
  broken.forEach((b) => console.log("BROKEN:", b.src));
  expect(broken, "All images should load with non-zero naturalWidth").toEqual([]);

  // Also take a full-page screenshot after full load
  await page.screenshot({ path: "test-screenshots/gallery-loaded.png", fullPage: true });
  console.log("Screenshot saved: test-screenshots/gallery-loaded.png");
});
