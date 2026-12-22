# Shree Beauty Salon LLC — Website

Production-ready marketing and appointment-request website for **Shree Beauty Salon LLC**, a hair, beauty and makeup salon in Charlotte, North Carolina. Brand direction: blush pink and ivory surfaces, deep pink calls to action, rose-gold/gold ornaments, layered peony florals, elegant script accents and editorial serif headings.

- Tagline: *Where the Beauty Begins*
- Contact: Shilpa · 704-819-4212 · shreebeautyclt@gmail.com
- Address: 1915 Arbor Vista Dr, Charlotte, NC
- Policy: **By Appointment Only**

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, featured services, bridal highlight, social section, FAQ |
| `/about` | Brand story, specialties, contact actions |
| `/services` | Full brochure price list with search, category filters, collapsible sections and category-level booking buttons |
| `/services#<category-id>` | Direct anchor for every category (threading, waxing, haircuts-styling, mens-haircuts, makeup-hair, facials, tinting, hair-color-highlights, hair-treatments, hair-spa) |
| `/gallery` | Filterable masonry gallery with lightbox, keyboard + swipe support |
| `/appointment` | Four-step appointment request form (services → date/time → details → review) |
| `/appointment?service=bridal-package` | Preselects the bridal package |
| `/appointment?category=facials` | Focuses the booking form on one service category |
| `/price-list` | Printable/save-as-PDF version of the price list (`noindex`) |
| `/privacy` | Privacy policy |
| `/sitemap.xml`, `/robots.txt` | SEO route files |

## Technology stack

- Next.js 16 (App Router, Turbopack, Cache Components) with React 19
- TypeScript (strict)
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Motion (`motion/react`) for hero/entrance animation, with `prefers-reduced-motion` respected in CSS
- lucide-react icons (brand social icons are drawn in-house in `src/components/shared/SocialIcons.tsx`)
- React Hook Form + Zod for appointment validation
- Playwright for end-to-end tests (Chromium, desktop + mobile projects)

## Prerequisites

- Node.js 20+ (developed on Node 24)
- npm 10+

## Local development

```bash
npm install
cp .env.example .env.local   # optional; defaults to http://localhost:3000
npm run dev                 # http://localhost:3000
```

Useful scripts:

```bash
npm run lint        # ESLint (next config)
npm run typecheck   # tsc --noEmit
npm run build       # production build
npm run start       # serve the production build
npm run test        # Playwright e2e suite (starts `npm run start` itself)
npm run assets      # regenerate original brand artwork into public/images
```

Playwright needs the browser binary once:

```bash
npx playwright install chromium
```

## Production build

```bash
npm run build
npm run start
```

The build prerenders every page statically and emits `sitemap.xml` and `robots.txt`.

## How to change prices

All services and prices live in **`src/data/services.ts`** as a typed list of
`ServiceCategory` → `ServiceItem`. Prices render everywhere from this single
source (home cards, `/services`, `/price-list`, appointment form, footer),
so edit that file only:

- `minPrice` — numeric starting price used for totals/estimates
- `priceLabel` — brochure wording such as `"$35 and up"` (used on the printable list)
- `startingFrom` — marks "and up" prices so estimates stay honest
- `note` / `includes` — brochure clarifications (e.g. bridal inclusions)
- Omit `minPrice` (`null`) to show **Contact for pricing**

The featured home cards and their starting-price labels are derived from the
same categories in `featuredServices`.

## How to update contact information

Edit **`src/data/business.ts`**: name, tagline, contact person, phone, email,
address, social URLs, and the derived `tel:` / `mailto:` / `sms:` / Google Maps
links. Nothing else hardcodes these values.

## How to replace photographs

1. Drop photos into `public/images/` (for example `public/images/gallery/`).
   Prefer WebP/AVIF; SVG brand artwork is currently used and passes through
   the image optimizer untransformed.
2. Reference them in `src/data/gallery.ts` (`src`, `width`, `height`, `alt`,
   `caption`, `category`). The masonry grid and lightbox read only this file.
3. The hero image is `public/images/hero/hero-portrait.svg` and the bridal
   portrait is `public/images/bridal/bridal-portrait.svg`; swap those files
   (keeping the names) or update the `Image` `src` in
   `src/components/home/Hero.tsx` / `BridalSection.tsx`.

Gallery pieces are labeled **“Style Inspiration”** so stock/artwork imagery is
never presented as client work. When real client photos are available, update
the captions and the disclosure note in `src/app/gallery/page.tsx`.

## How to update the salon logo

- The inline logo component is `src/components/shared/SalonLogo.tsx`
  (used in the header, footer and printable price list).
- `src/app/icon.svg` is the favicon.
- `public/images/logo/shree-logo.svg` is the standalone asset referenced by
  metadata, and `public/images/logo/og-cover.svg` is the social sharing image.
- When the brochure files (`references/business-card.webp`,
  `references/pricing-brochure.webp`) become available, export a transparent
  logo as `public/images/logo/shree-logo.webp`, replace the component's inline
  paths (or render `next/image` with that file), and point the Open Graph image
  at a photo-based `og-cover.jpg`.

The generated artwork can be recreated any time with `npm run assets`
(`scripts/generate-assets.mjs`).

## How to update social media links

Edit `business.socials` in `src/data/business.ts`. Every icon/button in the
header announcement bar, header drawer, footer, contact page, gallery page and
home social section reads from there and opens in a new tab with
`rel="noopener noreferrer"`.

## How the appointment request system works

`src/components/booking/AppointmentForm.tsx` implements four steps:

1. **Select Services** — grouped checkboxes with brochure prices, removable
   selections and a live estimated total. "and up" services are labeled as
   starting prices; quote-only services are called out.
2. **Preferred Appointment** — date (min = today in `America/New_York`),
   time, optional alternate date and special instructions. No opening hours or
   availability slots are invented; Shilpa confirms the slot.
3. **Customer Details** — name, phone, optional email and notes, validated
   with React Hook Form + Zod.
4. **Review Request** — full recap with edit shortcuts and four actions:
   SMS (`sms:+17048194212?body=…`), email
   (`mailto:shreebeautyclt@gmail.com?subject=…&body=…`),
   clipboard copy (with a selectable textarea fallback) and a call link
   (`tel:+17048194212`).

The message template lives in `src/lib/appointment.ts`. Requests are never
stored — no database, no localStorage, no analytics. The disclaimer "Your
appointment will be confirmed by Shilpa based on availability" is always
visible, and nothing claims delivery or confirmation. To integrate a real
booking backend later, replace the action handlers in step 4; the draft shape
is already centralized in `src/lib/appointment.ts`.

## Environment variables

`NEXT_PUBLIC_SITE_URL` — public origin used for canonical URLs, Open Graph
URLs, the sitemap, robots.txt and JSON-LD. No secrets are required. Locally it
defaults to `http://localhost:3000`; set it to the live domain in production.

## Deployment (Vercel)

1. Push this repository to GitHub/GitLab.
2. In Vercel: **Add New → Project**, import the repo, keep the detected
   Next.js defaults (build `npm run build`).
3. Add the environment variable
   `NEXT_PUBLIC_SITE_URL = https://<your-domain>` for Production (and Preview
   if desired).
4. Deploy. Subsequent pushes to the main branch redeploy automatically.

### Custom domain

1. Vercel project → **Settings → Domains → Add**, enter the salon's domain
   (for example `shreebeautyclt.com` and `www.shreebeautyclt.com`).
2. Follow Vercel's DNS instructions (A record `76.76.21.21` for the apex, or
   a CNAME to `cname.vercel-dns.com` for subdomains).
3. Wait for the issued SSL certificate, then confirm the domain shows as
   "Valid Configuration".
4. Update `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain and redeploy so
   canonical URLs, the sitemap and structured data all point to it.

## Testing summary

`npm run lint`, `npm run typecheck`, `npm run build` and `npm run test`
(Playwright, desktop Chromium + mobile Chromium) all pass locally. The suite
covers page rendering, navigation links, brochure prices, search/filter and
empty states, category anchors, quote-only pricing, the printable price list,
appointment validation (including past-date prevention, deep-link preselection
and SMS/email/tel link formats), gallery filters, lightbox and artwork loading,
contact/map/social integrations, the mobile drawer, the mobile action bar and
horizontal-overflow checks.
