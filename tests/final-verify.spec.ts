import { test, expect } from "@playwright/test";

async function fullLoad(page: import("@playwright/test").Page) {
  await page.waitForLoadState("domcontentloaded");
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= h; y += 300) {
    await page.evaluate((s) => window.scrollTo(0, s), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(
    () => Array.from(document.images).every(img => img.complete),
    { timeout: 20000 }
  );
}

async function brokenImages(page: import("@playwright/test").Page) {
  return page.evaluate(() =>
    Array.from(document.images)
      .filter(img => {
        let el: Element | null = img;
        while (el) {
          if (window.getComputedStyle(el as HTMLElement).display === "none") return false;
          el = el.parentElement;
        }
        const r = img.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (!img.complete || img.naturalWidth === 0);
      })
      .map(img => img.getAttribute("src") ?? "")
  );
}

test("/ — hero and bridal use real AI photos, no broken images", async ({ page }) => {
  await page.goto("/");
  await fullLoad(page);
  const heroSrc = await page.locator("section[aria-labelledby='hero-heading'] img").first().getAttribute("src");
  expect(decodeURIComponent(heroSrc ?? "")).toContain("shree-ai/hero.webp");
  const bridalSrc = await page.locator("section[aria-labelledby='bridal-heading'] img").first().getAttribute("src");
  expect(decodeURIComponent(bridalSrc ?? "")).toContain("shree-ai/bridal.webp");
  const cards = await page.locator("section[aria-labelledby='services-heading'] img").count();
  expect(cards).toBeGreaterThanOrEqual(8);
  expect(await brokenImages(page)).toEqual([]);
  await page.screenshot({ path: "test-screenshots/final-home.png", fullPage: true });
});

test("/about — curls.webp visible, no old SVG portrait", async ({ page }) => {
  await page.goto("/about");
  await fullLoad(page);
  const img = page.locator("section[aria-labelledby='story-heading'] img").first();
  const src = await img.getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-ai/curls.webp");
  expect(src).not.toContain("hero-portrait");
  expect(await brokenImages(page)).toEqual([]);
  await page.screenshot({ path: "test-screenshots/final-about.png", fullPage: true });
});

test("/gallery — 16 AI photos, filters work, lightbox opens", async ({ page }) => {
  await page.goto("/gallery");
  await fullLoad(page);
  await expect(page.getByRole("button", { name: /open full view/i })).toHaveCount(16);
  // Filter to bridal - should show 3
  await page.getByRole("button", { name: "Bridal & Occasions", exact: true }).click();
  await expect(page.getByRole("button", { name: /open full view/i })).toHaveCount(3);
  // Open lightbox
  await page.getByRole("button", { name: /open full view/i }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").locator("img").first()).toHaveAttribute("src", /shree-ai/);
  await page.keyboard.press("Escape");
  // Reset to All and check all photos
  await page.getByRole("button", { name: "All", exact: true }).click();
  await fullLoad(page);
  expect(await brokenImages(page)).toEqual([]);
  await page.screenshot({ path: "test-screenshots/final-gallery.png", fullPage: true });
});

test("/services — category headers show AI photos, View example works", async ({ page }) => {
  await page.goto("/services");
  await fullLoad(page);
  // Threading header photo
  const tSrc = await page.locator("#threading img").first().getAttribute("src") ?? "";
  expect(decodeURIComponent(tSrc)).toContain("shree-ai/threading.webp");
  // Expand threading and test View example
  const collapse = page.locator("#threading").getByRole("button", { name: /show prices/i });
  if (await collapse.count() > 0) await collapse.click();
  await page.locator("#threading-list").waitFor({ state: "visible" }).catch(() => {});
  const viewBtn = page.locator("#threading").getByRole("button", { name: /view style inspiration/i }).first();
  await expect(viewBtn).toBeVisible();
  await viewBtn.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img").first()).toHaveAttribute("src", /shree-ai/);
  await expect(dialog.getByText(/AI-generated style inspiration/i)).toBeVisible();
  await expect(dialog.getByRole("link", { name: /book this service/i })).toHaveAttribute("href", /\/appointment/);
  await page.keyboard.press("Escape");
  await page.screenshot({ path: "test-screenshots/final-services.png", fullPage: true });
});

test("all 17 AI WebPs return HTTP 200", async ({ request }) => {
  const keys = ["hero","haircut","curls","balayage","straight","spa","oil","henna","mens","threading","tinting","waxing","facial","massage","bridal","updo","saree"];
  for (const k of keys) {
    const r = await request.get(`/images/shree-ai/${k}.webp`);
    expect(r.status(), `${k}.webp`).toBe(200);
  }
});
