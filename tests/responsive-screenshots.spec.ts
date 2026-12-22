import { test } from "@playwright/test";

const devices = [
  { name: "iphone-se",    width: 320,  height: 568  },
  { name: "iphone-14",    width: 390,  height: 844  },
  { name: "android",      width: 412,  height: 915  },
  { name: "ipad",         width: 768,  height: 1024 },
  { name: "laptop",       width: 1280, height: 800  },
  { name: "desktop-hd",   width: 1440, height: 900  },
];

for (const d of devices) {
  test(`homepage @ ${d.name} (${d.width}px)`, async ({ page }) => {
    await page.setViewportSize({ width: d.width, height: d.height });
    await page.goto("/");
    await page.waitForLoadState("domcontentloaded");
    for (let y = 0; y <= 5000; y += 500) {
      await page.evaluate((s) => window.scrollTo(0, s), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.screenshot({
      path: `test-screenshots/responsive-home-${d.name}.png`,
      fullPage: true,
    });
  });
}
