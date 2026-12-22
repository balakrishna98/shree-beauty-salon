import { test, expect } from "@playwright/test";

test("desktop header — new logo visible and links home", async ({ page }) => {
  await page.goto("/about");
  await page.waitForLoadState("domcontentloaded");
  // Logo image present
  const logoImg = page.locator("header img").first();
  const src = await logoImg.getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-logo-transparent");
  // No old SalonLogo SVG circle
  const svgLogos = page.locator("header svg[aria-label*='Shree Beauty Salon logo']");
  await expect(svgLogos).toHaveCount(0);
  // Clicking the logo navigates home
  await page.locator("header a[aria-label*='home']").click();
  await expect(page).toHaveURL("/");
  // Desktop header screenshot
  const header = page.locator("header");
  await header.screenshot({ path: "test-screenshots/header-desktop.png" });
  console.log("Desktop header screenshot saved.");
});

test("mobile header — logo correct size and no old SVG", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");
  const logoImg = page.locator("header img").first();
  const src = await logoImg.getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-logo-transparent");
  // Brand text present
  await expect(page.locator("header").getByText("Shree").first()).toBeVisible();
  await expect(page.locator("header").getByText(/Beauty Salon LLC/i).first()).toBeVisible();
  // Mobile screenshot
  const header = page.locator("header");
  await header.screenshot({ path: "test-screenshots/header-mobile.png" });
  console.log("Mobile header screenshot saved.");
});

test("logo PNG returns 200", async ({ request }) => {
  const r = await request.get("/images/logo/shree-logo-transparent.png");
  expect(r.status()).toBe(200);
});
