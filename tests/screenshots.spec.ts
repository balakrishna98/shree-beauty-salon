/**
 * Visual verification screenshots — captures full-page renders and asserts
 * that every AI photo is loaded (non-zero naturalWidth) before saving.
 */
import { expect, test } from "@playwright/test";
import path from "node:path";

const screenshotDir = path.join(__dirname, "..", "test-screenshots");

const pages = [
  { name: "homepage", path: "/" },
  { name: "about", path: "/about" },
  { name: "services", path: "/services" },
  { name: "gallery", path: "/gallery" },
  { name: "appointment", path: "/appointment" },
];

/** Scroll through the page and wait for visible images to decode. */
async function triggerLazyLoad(page: import("@playwright/test").Page) {
  await page.evaluate(() => {
    const height = Math.min(document.body.scrollHeight, 8000);
    const steps = Math.ceil(height / 600);
    for (let i = 0; i <= steps; i++) {
      window.scrollTo(0, (height / steps) * i);
    }
    window.scrollTo(0, 0);
  });
  // Wait up to 10 s for images that are already in the viewport to finish loading
  await page
    .waitForFunction(() =>
      Array.from(document.images)
        .filter((img) => {
          const r = img.getBoundingClientRect();
          return r.bottom > 0 && r.top < window.innerHeight * 3;
        })
        .every((img) => img.complete),
    )
    .catch(() => {/* best-effort */});
}

/** Returns decoded photo key from a Next.js image URL or raw src. */
function extractPhotoKey(src: string): string {
  try {
    const url = new URL(src, "http://localhost");
    const encoded = url.searchParams.get("url") ?? src;
    return decodeURIComponent(encoded);
  } catch {
    return src;
  }
}

test.describe("visual verification", () => {
  for (const target of pages) {
    test(`${target.name} — screenshot and photo integrity`, async ({ page }) => {
      await page.goto(target.path);
      await page.waitForLoadState("domcontentloaded");
      await triggerLazyLoad(page);

      // Specific structural assertions per page
      if (target.path === "/about") {
        // About page photo: src attribute (after Next.js rewrite) encodes curls.webp
        const aboutImg = page
          .locator("section[aria-labelledby='story-heading'] img")
          .first();
        const src = await aboutImg.getAttribute("src");
        expect(extractPhotoKey(src ?? ""), "About page should use curls.webp").toContain(
          "shree-ai/curls.webp",
        );
        // Must NOT reference the old SVG portrait
        expect(src ?? "").not.toContain("hero-portrait");
      }

      if (target.path === "/gallery") {
        // All 16 AI photo buttons visible
        const galleryBtns = page.getByRole("button", { name: /open full view/i });
        await expect(galleryBtns).toHaveCount(16);
        // Every gallery img references shree-ai
        const gallerySrcs = await page
          .locator("ul.columns-1 img")
          .evaluateAll((imgs) =>
            imgs.map((img) => img.getAttribute("src") ?? ""),
          );
        for (const src of gallerySrcs) {
          expect(
            extractPhotoKey(src),
            `Gallery image should reference shree-ai: ${src}`,
          ).toMatch(/shree-ai\//);
        }
      }

      if (target.path === "/") {
        // Hero WebP
        const heroSrc = await page
          .locator("section[aria-labelledby='hero-heading'] img")
          .first()
          .getAttribute("src");
        expect(extractPhotoKey(heroSrc ?? "")).toContain("shree-ai/hero.webp");

        // Bridal WebP
        const bridalSrc = await page
          .locator("section[aria-labelledby='bridal-heading'] img")
          .first()
          .getAttribute("src");
        expect(extractPhotoKey(bridalSrc ?? "")).toContain("shree-ai/bridal.webp");

        // 8+ service card photos
        const cardCount = await page
          .locator("section[aria-labelledby='services-heading'] img")
          .count();
        expect(cardCount).toBeGreaterThanOrEqual(8);
      }

      if (target.path === "/services") {
        // Threading category header has the threading photo
        const threadingSrc = await page
          .locator("#threading img")
          .first()
          .getAttribute("src");
        expect(extractPhotoKey(threadingSrc ?? "")).toContain(
          "shree-ai/threading.webp",
        );
        // Expand the threading section to reveal price rows with View example buttons
        const expandBtn = page
          .locator("#threading")
          .getByRole("button", { name: /show prices/i });
        if (await expandBtn.count() > 0) await expandBtn.click();
        // Wait for the list to become visible
        await page.locator("#threading-list").waitFor({ state: "visible" }).catch(() => {});
        // View example buttons are present in the section
        const viewExBtns = page
          .locator("#threading")
          .getByRole("button", { name: /View style inspiration/i });
        await expect(viewExBtns.first()).toBeVisible();
      }

      // Check that visible images have non-zero naturalWidth (no broken photos)
      const brokenVisible = await page.evaluate(() =>
        Array.from(document.images)
          .filter((img) => {
            // Skip images whose closest ancestor has display:none (e.g. sm:hidden thumbnails)
            let el: Element | null = img;
            while (el) {
              const style = window.getComputedStyle(el as HTMLElement);
              if (style.display === "none" || style.visibility === "hidden") return false;
              el = el.parentElement;
            }
            const r = img.getBoundingClientRect();
            // Only check images that are in or near the visible area
            if (r.width === 0 || r.height === 0) return false;
            if (r.bottom < 0 || r.top > window.innerHeight * 4) return false;
            return !img.complete || img.naturalWidth === 0;
          })
          .map((img) => img.getAttribute("src") ?? "unknown"),
      );
      expect(
        brokenVisible,
        `Broken visible images on ${target.path}`,
      ).toEqual([]);

      // Save full-page screenshot
      await page.screenshot({
        path: `${screenshotDir}/${target.name}.png`,
        fullPage: true,
      });
      console.log(`Screenshot saved: test-screenshots/${target.name}.png`);
    });
  }
});
