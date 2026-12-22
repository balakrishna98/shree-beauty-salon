import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "Where the" },
  { path: "/about", heading: "About Shree Beauty Salon" },
  { path: "/services", heading: "Services & Pricing" },
  { path: "/gallery", heading: "Beauty Gallery" },
  { path: "/contact", heading: "Contact Us" },
  { path: "/appointment", heading: "Request an Appointment" },
  { path: "/privacy", heading: "Privacy Policy" },
  { path: "/price-list", heading: "Salon Price List" },
];

test.describe("pages and navigation", () => {
  for (const target of pages) {
    test(`renders ${target.path}`, async ({ page }) => {
      const response = await page.goto(target.path);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator("h1, h2").first()).toContainText(target.heading);
    });
  }

  test("header navigation links resolve", async ({ page }) => {
    test.skip(
      (test.info().project.name ?? "").includes("mobile"),
      "Desktop navigation is hidden on mobile viewports.",
    );
    await page.goto("/");
    const links = page.getByRole("banner").getByRole("link", { name: /home|about|services|gallery|contact|book appointment/i });
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(6);
    for (const label of ["About Us", "Services & Pricing", "Gallery", "Contact"]) {
      await page.getByRole("banner").getByRole("link", { name: label, exact: false }).first().click();
      await expect(page).toHaveURL(new RegExp(`/${label.split(" ")[0].toLowerCase()}`));
    }
  });

  test("footer shows dynamic copyright and privacy link", async ({ page }) => {
    await page.goto("/");
    const year = new Date().getFullYear().toString();
    await expect(page.getByRole("contentinfo")).toContainText(`© ${year}`);
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" }).last(),
    ).toHaveAttribute("href", "/privacy");
  });
});

test.describe("services and pricing", () => {
  const brochurePrices = [
    "$10", // eyebrows threading (rendered as $10 in price cell
    "$35", // full face threading
    "$500", // bridal package
    "$25", // men's haircut
    "$75", // root touch-up / shahnaz pearl
    "$300", // keratin
    "$200", // kera boost spa
    "$150", // luxurious spa
  ];

  for (const price of brochurePrices) {
    test(`shows brochure price ${price}`, async ({ page }) => {
      await page.goto("/services");
      await expect(page.getByText(price, { exact: true }).first()).toBeVisible();
    });
  }

  test("search narrows results and clear filters restores the menu", async ({ page }) => {
    await page.goto("/services");
    await page.getByLabel("Search services").fill("balayage");
    await expect(page.getByRole("region", { name: "Hair Color & Highlights" })).toBeVisible();
    await expect(page.getByText("Full Highlights / Balayage — Long Hair")).toBeVisible();
    await expect(page.getByText("Eyebrow Tinting")).toHaveCount(0);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByText("Eyebrow Tinting")).toBeVisible();
  });

  test("category filter and empty state work", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("button", { name: "Hair Spa", exact: true }).click();
    await expect(page.getByText("Kera Boost Spa")).toBeVisible();
    await expect(page.getByText("Oxy Bleach")).toHaveCount(0);
    await page.getByLabel("Search services").fill("zzzz-no-match");
    await expect(page.getByText("No services match your search.")).toBeVisible();
    await page.getByRole("button", { name: /clear filters/i }).last().click();
    await expect(page.getByText("Kera Boost Spa")).toBeVisible();
  });

  test("category anchors scroll to the matching section", async ({ page }) => {
    await page.goto("/services#hair-spa");
    await expect(page.locator("#hair-spa")).toBeVisible();
  });

  test("quote-only service communicates contact for pricing", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByText("Permanent Straightening").first()).toBeVisible();
    await expect(page.getByText("Contact for pricing").first()).toBeVisible();
  });

  test("price list page contains every category and print button", async ({ page }) => {
    await page.goto("/price-list");
    for (const name of ["Threading", "Waxing", "Facials", "Hair Spa", "Makeup & Hair"]) {
      await expect(page.getByRole("heading", { name, exact: false })).toBeVisible();
    }
    await expect(page.getByRole("button", { name: "Print / Save as PDF" })).toBeVisible();
  });
});

test.describe("appointment request flow", () => {
  test("validates required fields and blocks past dates", async ({ page }) => {
    await page.goto("/appointment");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Please select at least one service to continue.")).toBeVisible();

    await page.getByRole("checkbox", { name: /^eyebrows$/i }).check();
    await page.getByRole("checkbox", { name: /bridal package/i }).check();
    const summary = page.getByRole("complementary", { name: "Selected services summary" });
    await expect(summary).toContainText("Estimated total (starting from): $510");

    await page.getByRole("button", { name: "Continue" }).click();

    const dateInput = page.getByLabel(/preferred date/i);
    await expect(dateInput).toHaveAttribute("min", /^\d{4}-\d{2}-\d{2}$/);
    const value = await dateInput.getAttribute("min");
    await dateInput.fill("2000-01-01");
    await page.getByLabel(/preferred time/i).fill("10:00");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Please choose today or a future date.")).toBeVisible();

    await dateInput.fill(value as string);
    await page.getByRole("button", { name: "Continue" }).click();

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(page.getByText("Please enter a phone number we can reach you at.")).toBeVisible();

    await page.getByLabel(/full name/i).fill("Test Customer");
    await page.getByLabel(/phone number/i).fill("704-555-0100");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByRole("heading", { name: "Review Request" })).toBeVisible();
    await expect(page.getByText("Test Customer").first()).toBeVisible();
    const review = page.getByRole("region", { name: "Review Request" });
    const sms = review.getByRole("link", { name: /send request via text message/i });
    await expect(sms).toHaveAttribute("href", /^sms:\+17048194212\?body=/);
    const mail = review.getByRole("link", { name: /send request via email/i });
    await expect(mail).toHaveAttribute("href", /^mailto:shreebeautyclt@gmail\.com\?subject=/);
    await expect(review.getByRole("link", { name: /call shilpa/i })).toHaveAttribute("href", "tel:+17048194212");
    await expect(page.getByText(/Your appointment will be confirmed by Shilpa based on availability./)).toBeVisible();
  });

  test("bridal deep link preselects the bridal package", async ({ page }) => {
    await page.goto("/appointment?service=bridal-package");
    await expect(page.getByRole("checkbox", { name: /bridal package/i })).toBeChecked();
    const summary = page.getByRole("complementary", { name: "Selected services summary" });
    await expect(summary).toContainText("Estimated total (starting from): $500");
  });

  test("category deep link focuses the matching service group", async ({ page }) => {
    await page.goto("/appointment?category=facials");
    await expect(page.getByRole("button", { name: "Facials", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("Shahnaz Gold Facial")).toBeVisible();
  });
});

test.describe("gallery", () => {
  test("filters, opens lightbox and supports keyboard navigation", async ({ page }) => {
    await page.goto("/gallery");
    // The bridal category has 3 AI photos (bridal, updo, saree)
    await page.getByRole("button", { name: "Bridal & Occasions", exact: true }).click();
    await expect(page.getByRole("button", { name: /open full view/i })).toHaveCount(3);
    await page.getByRole("button", { name: /open full view/i }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /follow us on instagram/i })).toHaveAttribute("href", "https://www.instagram.com/shreebeautyclt/");
    await expect(page.getByRole("link", { name: /view our facebook page/i })).toHaveAttribute("href", "https://www.facebook.com/ShreeBeautyCLT/");
  });

  test("gallery shows 16 AI photos in All filter", async ({ page }) => {
    await page.goto("/gallery");
    const cards = page.getByRole("button", { name: /open full view/i });
    await expect(cards).toHaveCount(16);
  });

  test("gallery shows AI disclaimer", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.getByText(/AI-generated style inspiration/i).first()).toBeVisible();
  });

  test("renders gallery AI photos without broken images", async ({ page }) => {
    await page.goto("/gallery");
    // Scroll through the masonry layout so lazy-loaded photos are requested.
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
              }),
        ),
      );
    });
    const images = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img")).map((img) => ({
        src: img.getAttribute("src") ?? "",
        complete: img.complete,
        naturalWidth: img.naturalWidth,
      })),
    );
    // At least 16 gallery photos
    expect(images.length).toBeGreaterThanOrEqual(16);
    for (const image of images) {
      expect(image.complete && image.naturalWidth > 0).toBeTruthy();
    }
  });
});

test.describe("contact integrations", () => {
  test("exposes call, text, email, directions, maps embed and socials", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByRole("link", { name: /call now/i })).toHaveAttribute("href", "tel:+17048194212");
    await expect(page.getByRole("link", { name: /send text message/i })).toHaveAttribute("href", "sms:+17048194212");
    await expect(page.getByRole("link", { name: /send email/i })).toHaveAttribute("href", "mailto:shreebeautyclt@gmail.com");
    await expect(page.getByRole("link", { name: /get directions/i })).toHaveAttribute(
      "href",
      "https://www.google.com/maps/search/?api=1&query=1915%20Arbor%20Vista%20Dr%2C%20Charlotte%2C%20NC",
    );
    await expect(page.locator("iframe[title*='Map']")).toHaveAttribute("src", /google\.com\/maps/);
    const instagram = page.getByRole("link", { name: /@shreebeautyclt|instagram/i }).first();
    await expect(instagram).toHaveAttribute("href", "https://www.instagram.com/shreebeautyclt/");
    const facebook = page.getByRole("link", { name: /facebook/i }).first();
    await expect(facebook).toHaveAttribute("href", "https://www.facebook.com/ShreeBeautyCLT/");
  });
});

test.describe("mobile experience", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("mobile menu opens and bottom action bar is present", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();

    const quick = page.getByRole("navigation", { name: "Quick actions" });
    await expect(quick.getByRole("link", { name: /call shilpa/i })).toHaveAttribute("href", "tel:+17048194212");
    await expect(quick.getByRole("link", { name: /directions/i })).toHaveAttribute("href", /google\.com\/maps/);
    await expect(quick.getByRole("link", { name: /book now/i })).toHaveAttribute("href", "/appointment");
  });

  test("has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test.describe("console and requests", () => {
  test("no unexpected console errors or failed requests", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(`console: ${message.text()}`);
    });
    page.on("requestfailed", (request) => {
      const failure = request.failure()?.errorText ?? "";
      const url = request.url();
      let host = "";
      try {
        host = new URL(url).hostname;
      } catch {
        host = "";
      }
      // Client-side navigation cancels in-flight prefetch (/_rsc) and image
      // requests; Chromium sometimes reports no error text for those. Maps
      // embeds may be unavailable inside the sandboxed browser. None of these
      // are site defects.
      const aborted =
        failure.length === 0 ||
        failure.includes("ABORTED") ||
        url.includes("/_rsc=");
      const thirdParty = !["127.0.0.1", "localhost"].includes(host);
      if (!aborted && !thirdParty) problems.push(`request failed: ${url} (${failure})`);
    });
    for (const target of pages) {
      await page.goto(target.path);
      await page.waitForLoadState("networkidle");
    }
    expect(problems).toEqual([]);
  });
});
