import { test, expect } from "@playwright/test";
test("debug threading buttons", async ({ page }) => {
  await page.goto("/services");
  await page.waitForLoadState("domcontentloaded");
  const names = await page.locator("#threading button").evaluateAll(
    (btns: Element[]) => (btns as HTMLButtonElement[]).map((b) => ({
      text: b.textContent?.trim()?.substring(0,60) ?? "",
      label: b.getAttribute("aria-label")?.substring(0,80) ?? ""
    }))
  );
  // Print via test title
  for (const n of names) console.log("BTN:", JSON.stringify(n));
  expect(names.length).toBeGreaterThan(0);
});
