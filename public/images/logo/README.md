# Replace this folder's artwork with the salon's supplied assets

`shree-logo.svg` — standalone emblem used for sharing/download links.
`og-cover.svg` — social sharing preview image.

When the brochure files (`references/business-card.webp`,
`references/pricing-brochure.webp`) are available, export a transparent logo
as `public/images/logo/shree-logo.webp` (or `.png`) and a photo-based
`og-cover.jpg`, then update the references in `src/app/layout.tsx` and
`src/components/shared/SalonLogo.tsx`.
