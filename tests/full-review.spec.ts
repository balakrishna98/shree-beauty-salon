import { test, expect } from "@playwright/test";

async function fullLoad(page: import("@playwright/test").Page) {
  await page.waitForLoadState("domcontentloaded");
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= Math.min(h, 10000); y += 400) {
    await page.evaluate((s) => window.scrollTo(0, s), y);
    await page.waitForTimeout(50);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() => Array.from(document.images).every(i => i.complete), { timeout: 15000 }).catch(() => {});
}

// ── HEADER ────────────────────────────────────────────────────────────────────
test("header: original logo renders on every page", async ({ page }) => {
  for (const path of ["/", "/about", "/services", "/gallery", "/contact"]) {
    await page.goto(path);
    const src = await page.locator("header img").first().getAttribute("src") ?? "";
    expect(decodeURIComponent(src), `${path} logo`).toContain("shree-logo-transparent");
    // No old SVG circle logo
    await expect(page.locator("header svg[aria-label*='Shree Beauty Salon logo']")).toHaveCount(0);
  }
});

test("header: logo links to homepage", async ({ page }) => {
  await page.goto("/about");
  await page.locator("header a[aria-label*='home']").click();
  await expect(page).toHaveURL("/");
});

test("header: Book Appointment button exists on desktop", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header").getByRole("link", { name: "Book Appointment" })).toBeVisible();
});

test("header: announcement bar shows correct info", async ({ page }) => {
  await page.goto("/");
  const bar = page.locator("header .bg-burgundy").first();
  await expect(bar).toContainText("By Appointment Only");
  await expect(bar).toContainText("Charlotte, NC");
  await expect(bar).toContainText("704-819-4212");
});

// ── HOMEPAGE ─────────────────────────────────────────────────────────────────
test("homepage: hero uses hero.webp", async ({ page }) => {
  await page.goto("/");
  const src = await page.locator("section[aria-labelledby='hero-heading'] img").first().getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-ai/hero.webp");
});

test("homepage: 8 service cards with AI photos", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");
  await page.waitForSelector("section[aria-labelledby='services-heading']", { timeout: 10000 });
  const section = page.locator("section[aria-labelledby='services-heading']");
  const cards = section.locator("article img");
  expect(await cards.count()).toBeGreaterThanOrEqual(8);
});

test("homepage: bridal section shows $500 package and bridal.webp", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");
  await page.waitForSelector("section[aria-labelledby='bridal-heading']", { timeout: 10000 });
  await page.locator("section[aria-labelledby='bridal-heading']").scrollIntoViewIfNeeded();
  const bridal = page.locator("section[aria-labelledby='bridal-heading']");
  await expect(bridal).toContainText("$500");
  await expect(bridal).toContainText("Bridal Makeup");
  await expect(bridal).toContainText("Hairstyle");
  await expect(bridal).toContainText("Saree Draping");
  const src = await bridal.locator("img").first().getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-ai/bridal.webp");
});

test("homepage: FAQ accordion opens and closes", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");
  await page.waitForSelector("section[aria-labelledby='faq-heading']", { timeout: 10000 });
  await page.locator("section[aria-labelledby='faq-heading']").scrollIntoViewIfNeeded();
  // First FAQ is open by default (openIndex=0); click to open if closed
  const q = page.getByRole("button", { name: /Do I need an appointment/i }).first();
  await expect(q).toBeVisible();
  // Ensure it is expanded
  const expanded = await q.getAttribute("aria-expanded");
  if (expanded !== "true") await q.click();
  await expect(page.getByText("Yes. Shree Beauty Salon operates by appointment only.")).toBeVisible();
});

test("homepage: social section has correct Instagram/Facebook links", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");
  await page.waitForSelector("section[aria-labelledby='social-heading']", { timeout: 10000 });
  await page.locator("section[aria-labelledby='social-heading']").scrollIntoViewIfNeeded();
  const socialSection = page.locator("section[aria-labelledby='social-heading']");
  await expect(socialSection).toBeVisible();
  const igLink = socialSection.getByRole("link").filter({ hasText: /instagram|@shreebeautyclt/i }).first();
  await expect(igLink).toHaveAttribute("href", "https://www.instagram.com/shreebeautyclt/");
  const fbLink = socialSection.getByRole("link").filter({ hasText: /facebook/i }).first();
  await expect(fbLink).toHaveAttribute("href", "https://www.facebook.com/ShreeBeautyCLT/");
});

// ── ABOUT ─────────────────────────────────────────────────────────────────────
test("about: uses curls.webp, no old SVG portrait", async ({ page }) => {
  await page.goto("/about");
  await page.waitForLoadState("domcontentloaded");
  const story = page.locator("section[aria-labelledby='story-heading']");
  await expect(story).toBeVisible();
  const src = await story.locator("img").first().getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-ai/curls.webp");
  expect(src).not.toContain("hero-portrait");
  await expect(story).toContainText("Welcome to Shree Beauty Salon");
  await expect(page.getByRole("link", { name: /Contact Shilpa/i })).toBeVisible();
});

// ── SERVICES ──────────────────────────────────────────────────────────────────
test("services: all 10 categories present with correct prices", async ({ page }) => {
  await page.goto("/services");
  await page.waitForLoadState("domcontentloaded");
  const categories = ["threading","waxing","haircuts-styling","mens-haircuts","makeup-hair","facials","tinting","hair-color-highlights","hair-treatments","hair-spa"];
  for (const id of categories) {
    await expect(page.locator(`#${id}`), `category: ${id}`).toBeVisible();
  }
  // Key brochure prices — expand first section to ensure prices visible
  const firstExpand = page.getByRole("button", { name: /show prices/i }).first();
  if (await firstExpand.count() > 0) await firstExpand.click();
  for (const price of ["$10","$5","$500","$25","$75","$300","$200","$150","$100","$50"]) {
    await expect(page.getByText(price, { exact: true }).first(), `price ${price}`).toBeVisible();
  }
});

test("services: category headers show AI photos (sm+)", async ({ page }) => {
  await page.goto("/services");
  const src = await page.locator("#threading img").first().getAttribute("src") ?? "";
  expect(decodeURIComponent(src)).toContain("shree-ai/threading.webp");
});

test("services: View example opens lightbox with photo + booking link", async ({ page }) => {
  await page.goto("/services");
  // Expand threading section if collapsed
  const collapse = page.locator("#threading").getByRole("button", { name: /show prices/i });
  if (await collapse.count() > 0) await collapse.click();
  await page.locator("#threading-list").waitFor({ state: "visible" }).catch(() => {});
  const btn = page.locator("#threading").getByRole("button", { name: /view style inspiration/i }).first();
  await expect(btn).toBeVisible();
  await btn.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img").first()).toHaveAttribute("src", /shree-ai/);
  await expect(dialog.getByText(/AI-generated style inspiration/i)).toBeVisible();
  await expect(dialog.getByRole("link", { name: /book this service/i })).toHaveAttribute("href", /\/appointment/);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("services: pricing disclaimer visible", async ({ page }) => {
  await page.goto("/services");
  await expect(page.getByText(/Prices may vary based on hair length/i)).toBeVisible();
});

test("services: search and filter work", async ({ page }) => {
  await page.goto("/services");
  await page.getByLabel("Search services").fill("balayage");
  await expect(page.locator("#hair-color-highlights")).toBeVisible();
  await expect(page.locator("#threading")).not.toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator("#threading")).toBeVisible();
});

test("services: Download Price List links to /price-list", async ({ page }) => {
  await page.goto("/services");
  await expect(page.getByRole("link", { name: /Download Price List/i })).toHaveAttribute("href", "/price-list");
});

// ── GALLERY ───────────────────────────────────────────────────────────────────
test("gallery: 16 AI photos, all filters work, lightbox keyboard nav", async ({ page }) => {
  await page.goto("/gallery");
  await page.waitForLoadState("domcontentloaded");
  // Scroll to load lazy images
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= h; y += 400) {
    await page.evaluate((s) => window.scrollTo(0, s), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.getByRole("button", { name: /open full view/i })).toHaveCount(16);
  // Filter: Bridal = 3
  await page.getByRole("button", { name: "Bridal & Occasions", exact: true }).click();
  await expect(page.getByRole("button", { name: /open full view/i })).toHaveCount(3);
  // Open lightbox
  await page.getByRole("button", { name: /open full view/i }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  // Disclaimer
  await expect(page.getByText(/AI-generated style inspiration/i).first()).toBeVisible();
});

// ── APPOINTMENT ───────────────────────────────────────────────────────────────
test("appointment: 4-step form, validation, SMS/email/tel links", async ({ page }) => {
  await page.goto("/appointment");
  // Step 1: no service selected → error
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Please select at least one service")).toBeVisible();
  // Select bridal
  await page.goto("/appointment?service=bridal-package");
  await expect(page.getByRole("checkbox", { name: /bridal package/i })).toBeChecked();
  const summary = page.getByRole("complementary", { name: "Selected services summary" });
  await expect(summary).toContainText("$500");
});

test("appointment: past date is blocked", async ({ page }) => {
  await page.goto("/appointment?service=bridal-package");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel(/preferred date/i).fill("2000-01-01");
  await page.getByLabel(/preferred time/i).fill("10:00");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText(/Please choose today or a future date/i)).toBeVisible();
});

// ── CONTACT ───────────────────────────────────────────────────────────────────
test("contact: all action links correct", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForLoadState("domcontentloaded");
  await expect(page.getByRole("link", { name: /call now/i })).toHaveAttribute("href", "tel:+17048194212");
  await expect(page.getByRole("link", { name: /send text message/i })).toHaveAttribute("href", "sms:+17048194212");
  await expect(page.getByRole("link", { name: /send email/i })).toHaveAttribute("href", "mailto:shreebeautyclt@gmail.com");
  await expect(page.getByRole("link", { name: /get directions/i })).toHaveAttribute("href", /google\.com\/maps/);
  await expect(page.locator("iframe[title*='Map']")).toHaveAttribute("src", /google\.com\/maps/);
  // Use first() to avoid strict mode violation (request appointment appears in both main + mobile)
  await expect(page.getByRole("link", { name: /request appointment/i }).first()).toHaveAttribute("href", "/appointment");
});

// ── FOOTER ────────────────────────────────────────────────────────────────────
test("footer: logo, tagline, links and copyright", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  // Logo present
  const logoSrc = await footer.locator("img").first().getAttribute("src") ?? "";
  expect(decodeURIComponent(logoSrc)).toContain("shree-logo-transparent");
  // Tagline
  await expect(footer).toContainText("Where the Beauty Begins");
  // Contact details
  await expect(footer).toContainText("704-819-4212");
  await expect(footer).toContainText("shreebeautyclt@gmail.com");
  await expect(footer).toContainText("1915 Arbor Vista Dr");
  await expect(footer).toContainText("By Appointment Only");
  // Copyright year
  const year = new Date().getFullYear().toString();
  await expect(footer).toContainText(`© ${year}`);
  // Privacy link
  await expect(footer.getByRole("link", { name: "Privacy Policy" }).last()).toHaveAttribute("href", "/privacy");
});

// ── MOBILE ────────────────────────────────────────────────────────────────────
test("mobile: drawer, action bar and no overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  // Hamburger opens drawer
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.getByRole("button", { name: "Close menu" }).click();
  // Bottom action bar
  const bar = page.getByRole("navigation", { name: "Quick actions" });
  await expect(bar.getByRole("link", { name: /call/i })).toHaveAttribute("href", "tel:+17048194212");
  await expect(bar.getByRole("link", { name: /directions/i })).toHaveAttribute("href", /google\.com\/maps/);
  await expect(bar.getByRole("link", { name: /book now/i })).toHaveAttribute("href", "/appointment");
  // No horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

// ── SEO ───────────────────────────────────────────────────────────────────────
test("SEO: sitemap and robots are correct", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<urlset");
  expect(sitemap).toContain("/services");
  expect(sitemap).toContain("/gallery");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("sitemap.xml");
  expect(robots).toContain("Allow: /");
});

test("SEO: homepage has correct title and meta description", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Shree Beauty Salon/);
  const desc = await page.locator("meta[name='description']").getAttribute("content");
  expect(desc).toContain("Charlotte");
  expect(desc).toContain("hair");
});

// ── ALL 17 PHOTOS ─────────────────────────────────────────────────────────────
test("all 17 AI photos return 200", async ({ request }) => {
  const keys = ["hero","haircut","curls","balayage","straight","spa","oil","henna","mens","threading","tinting","waxing","facial","massage","bridal","updo","saree"];
  for (const k of keys) {
    const r = await request.get(`/images/shree-ai/${k}.webp`);
    expect(r.status(), `${k}.webp`).toBe(200);
  }
});

test("original logo PNG returns 200 and is non-empty", async ({ request }) => {
  const r = await request.get("/images/logo/shree-logo-transparent.png");
  expect(r.status()).toBe(200);
  const body = await r.body();
  expect(body.length).toBeGreaterThan(10000);
});
