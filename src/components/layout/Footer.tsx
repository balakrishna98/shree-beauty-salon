import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/shared/SocialIcons";
import ShreeLogo from "@/components/shared/ShreeLogo";
import { GoldDivider } from "@/components/shared/SectionHeading";
import { Peony, LeafSprig } from "@/components/shared/floral";
import {
  business,
  addressOneLine,
  contactLinks,
  externalLinkProps,
} from "@/data/business";
import { serviceCategories } from "@/data/services";
import { routes } from "@/lib/site";

/** Cached so prerendering stays deterministic under Cache Components. */
async function currentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className="relative overflow-hidden bg-burgundy text-ivory">
      <Peony
        className="pointer-events-none absolute -left-10 -top-10 opacity-25"
        palette="rose"
        size={190}
      />
      <Peony
        className="pointer-events-none absolute -bottom-12 -right-10 rotate-180 opacity-20"
        palette="rose"
        size={210}
      />
      <LeafSprig className="pointer-events-none absolute right-10 top-8 opacity-30" size={130} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne to-transparent" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <div className="flex items-center gap-3">
            <ShreeLogo />
            <span className="flex flex-col leading-tight">
              <span className="font-script text-3xl text-softpink">Shree</span>
              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/80">
                Beauty Salon LLC
              </span>
            </span>
          </div>
          <p className="mt-4 font-display text-sm italic text-champagne">
            {business.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/80">
            Personalized hair, beauty and makeup services for everyday care and
            special occasions in Charlotte, North Carolina.
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="font-display text-lg text-ivory">Quick Links</h2>
          <GoldDivider tone="dark" />
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { href: routes.home, label: "Home" },
              { href: routes.about, label: "About Us" },
              { href: routes.services, label: "Services & Pricing" },
              { href: routes.gallery, label: "Gallery" },
              { href: routes.contact, label: "Contact Us" },
              { href: routes.appointment, label: "Request Appointment" },
              { href: routes.privacy, label: "Privacy Policy" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-8 items-center text-ivory/85 underline-offset-4 hover:text-champagne hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h2 className="font-display text-lg text-ivory">Our Services</h2>
          <GoldDivider tone="dark" />
          <ul className="mt-4 space-y-2 text-sm">
            {serviceCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`${routes.services}#${category.id}`}
                  className="inline-flex min-h-8 items-center text-ivory/85 underline-offset-4 hover:text-champagne hover:underline"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg text-ivory">
            Contact {business.contactPerson}
          </h2>
          <GoldDivider tone="dark" />
          <ul className="mt-4 space-y-3 text-sm text-ivory/85">
            <li>
              <a
                href={contactLinks.phone}
                className="inline-flex items-start gap-2 hover:text-champagne"
              >
                <Phone aria-hidden="true" size={15} className="mt-0.5 text-champagne" />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={contactLinks.email}
                className="inline-flex items-start gap-2 hover:text-champagne"
              >
                <Mail aria-hidden="true" size={15} className="mt-0.5 text-champagne" />
                {business.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin aria-hidden="true" size={15} className="mt-0.5 text-champagne" />
              <span>{addressOneLine}</span>
            </li>
            <li className="text-champagne">{business.appointmentPolicy}</li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={business.socials.instagram.url}
              aria-label={`Instagram ${business.socials.instagram.handle}`}
              {...externalLinkProps}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne/60 text-champagne transition-colors hover:bg-champagne/15"
            >
              <InstagramIcon aria-hidden="true" size={18} />
            </a>
            <a
              href={business.socials.facebook.url}
              aria-label="Shree Beauty Salon on Facebook"
              {...externalLinkProps}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne/60 text-champagne transition-colors hover:bg-champagne/15"
            >
              <FacebookIcon aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-champagne/25 bg-burgundy/95">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ivory/80 sm:flex-row">
          <p>
            © {year} {business.name}. All Rights Reserved.
          </p>
          <Link
            href={routes.privacy}
            className="underline decoration-champagne/50 underline-offset-4 hover:text-champagne"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
