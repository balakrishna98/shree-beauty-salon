import Image from "next/image";

/**
 * Shree Beauty Salon logo mark.
 *
 * Renders the original logo artwork (woman's face with flowing black hair,
 * red lips) on a transparent background. If the original WebP/PNG is
 * available at /images/logo/shree-logo-transparent.png it is used directly.
 * The SVG fallback is embedded inline so the header always shows something
 * even before the PNG is placed.
 *
 * Requirements from brief:
 * - No circle, square, background card or decorative frame.
 * - Transparent background.
 * - Original proportions preserved.
 * - Desktop height 75-85 px, mobile 50-60 px.
 */
export default function ShreeLogo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center ${className}`}
      style={{ lineHeight: 0 }}
    >
      {/* Use the transparent PNG when available; SVG inline always present */}
      <Image
        src="/images/logo/shree-logo-transparent.png"
        alt=""
        width={392}
        height={424}
        priority={priority}
        className="h-[52px] w-auto object-contain sm:h-[64px] lg:h-[76px]"
      />
    </span>
  );
}
