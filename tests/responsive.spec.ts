import { test, expect } from "@playwright/test";

const viewports = [
  { name: "iPhone-SE",       width: 320,  height: 568  },
  { name: "iPhone-14",       width: 390,  height: 844  },
  { name: "iPhone-14-Plus",  width: 430,  height: 932  },
  { name: "Android-Small",   width: 360,  height: 740  },
  { name: "Android-Large",   width: 412,  height: 915  },
  { name: "iPad-Mini",       width: 768,  height: 1024 },
  { name: "iPad-Pro",        width: 1024, height: 1366 },
  { name: "Laptop",          width: 1280, height: 800  },
  { name: "Desktop-HD",      width: 1440, height: 900  },
  { name: "Desktop-FHD",     width: 1920, height: 1080 },
];

const pages = [
  { name: "home",        path: "/" },
  { name: "about",       path: "/about" },
  { name: "services",    path: "/services" },
  { name: "gallery",     path: "/gallery" },
  { name: "contact",     path: "/contact" },
  { name: "appointment", path: "/appointment" },
];

for (const vp of viewports) {
  test.describe(`${vp.name} (${vp.width}×${vp.height})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const pg of pages) {
      test(`${pg.name} — no overflow, no broken layout`, async ({ page }) => {
        await page.goto(pg.path);
        await page.waitForLoadState("domcontentloaded");

        // ── 1. No horizontal overflow ─────────────────────────────────────
        const overflow = await page.evaluate(() =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow, `Horizontal overflow on ${pg.name} @ ${vp.width}px`).toBeLessThanOrEqual(2);

        // ── 2. Header always visible ──────────────────────────────────────
        const header = page.locator("header");
        await expect(header).toBeVisible();

        // ── 3. Logo visible ───────────────────────────────────────────────
        const logo = header.locator("img").first();
        await expect(logo).toBeVisible();

        // ── 4. Main content visible ───────────────────────────────────────
        await expect(page.locator("main")).toBeVisible();

        // ── 5. Footer visible ─────────────────────────────────────────────
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(200);
        await expect(page.locator("footer")).toBeVisible();

        // ── 6. No element wider than viewport ─────────────────────────────
        const tooWide = await page.evaluate((vpWidth) => {
          const elements = Array.from(document.querySelectorAll("*"));
          return elements
            .filter(el => {
              const r = el.getBoundingClientRect();
              return r.width > vpWidth + 2 && r.left < vpWidth;
            })
            .slice(0, 3)
            .map(el => `${el.tagName}.${el.className.toString().substring(0,40)}`);
        }, vp.width);
        expect(tooWide, `Elements wider than viewport on ${pg.name} @ ${vp.width}px`).toEqual([]);

        // ── 7. Mobile action bar on small screens ─────────────────────────
        if (vp.width < 768) {
          const bar = page.getByRole("navigation", { name: "Quick actions" });
          await expect(bar).toBeVisible();
          // No content hidden behind bar (body padding-bottom)
          const bodyPB = await page.evaluate(() =>
            parseInt(window.getComputedStyle(document.body).paddingBottom || "0")
          );
          // main has pb-20 (80px) on mobile to clear the bar
          const mainPB = await page.evaluate(() => {
            const main = document.querySelector("main");
            return main ? parseInt(window.getComputedStyle(main).paddingBottom || "0") : 0;
          });
          expect(mainPB + bodyPB, "Content must clear mobile action bar").toBeGreaterThanOrEqual(60);
        }

        // ── 8. All text readable (min font size 11px) ─────────────────────
        const tinyText = await page.evaluate(() =>
          Array.from(document.querySelectorAll("p,span,a,li,button,label,h1,h2,h3"))
            .filter(el => {
              const style = window.getComputedStyle(el);
              const size = parseFloat(style.fontSize);
              const display = style.display;
              return size < 10 && display !== "none" && el.textContent!.trim().length > 0;
            })
            .slice(0, 3)
            .map(el => `${el.tagName}: "${el.textContent!.trim().substring(0,30)}" (${window.getComputedStyle(el).fontSize})`)
        );
        expect(tinyText, `Text too small on ${pg.name} @ ${vp.width}px`).toEqual([]);

        // ── 9. Screenshot ─────────────────────────────────────────────────
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: `test-screenshots/responsive-${vp.name}-${pg.name}.png`,
          fullPage: false, // viewport-only for speed
        });
      });
    }

    // ── Mobile-specific: hamburger menu works ─────────────────────────────
    if (vp.width < 1024) {
      test("mobile nav drawer opens and closes", async ({ page }) => {
        await page.goto("/");
        await page.waitForLoadState("domcontentloaded");
        const burger = page.getByRole("button", { name: "Open menu" });
        await expect(burger).toBeVisible();
        await burger.click();
        await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
        await page.getByRole("button", { name: "Close menu" }).click();
        await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
      });
    }

    // ── Desktop-specific: main nav links visible ──────────────────────────
    if (vp.width >= 1024) {
      test("desktop nav visible", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
        await expect(page.locator("header").getByRole("link", { name: "Book Appointment" })).toBeVisible();
      });
    }
  });
}
