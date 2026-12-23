import type { Metadata } from "next";
import { CalendarCheck, Mail, MapPin, MessageSquare, Navigation, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/shared/SocialIcons";
import PageHeader from "@/components/shared/PageHeader";
import { Peony } from "@/components/shared/floral";
import {
  addressOneLine,
  business,
  contactLinks,
  externalLinkProps,
} from "@/data/business";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Shree Beauty Salon in Charlotte, NC. Call 704-819-4212, email shreebeautyclt@gmail.com or book an appointment online.",
  alternates: { canonical: routes.contact },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="We'd Love to Hear From You"
        title="Contact Us"
        subtitle="Get in touch with us to schedule your visit."
      />

      <section
        aria-labelledby="contact-details"
        className="relative overflow-hidden bg-ivory py-12 sm:py-16"
      >
        <Peony
          size={150}
          palette="blush"
          className="pointer-events-none absolute -left-16 top-16 opacity-25"
        />

        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">

          {/* ── Left column ─────────────────────────────────────── */}
          <div className="flex flex-col gap-6">
            <div>
              <h2
                id="contact-details"
                className="font-display text-2xl text-ink sm:text-3xl"
              >
                {business.name}
              </h2>
              <p className="mt-1 text-base text-muted">
                We&apos;re here to help with appointments and inquiries.
              </p>
            </div>

            {/* Contact info card */}
            <div className="overflow-hidden rounded-2xl border border-gold/45 bg-white shadow-cardpink">
              {/* Phone */}
              <a
                href={contactLinks.phone}
                className="flex items-center gap-4 px-5 py-4 transition hover:bg-softpink/30"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 text-primary">
                  <Phone aria-hidden="true" size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Phone
                  </span>
                  <span className="text-base font-medium text-ink">
                    {business.phoneDisplay}
                  </span>
                </span>
              </a>

              <div className="mx-5 h-px bg-gold/20" />

              {/* Email */}
              <a
                href={contactLinks.email}
                className="flex items-center gap-4 px-5 py-4 transition hover:bg-softpink/30"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 text-primary">
                  <Mail aria-hidden="true" size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Email
                  </span>
                  <span className="break-all text-base text-ink">
                    {business.email}
                  </span>
                </span>
              </a>

              <div className="mx-5 h-px bg-gold/20" />

              {/* Location */}
              <div className="flex items-center gap-4 px-5 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 text-primary">
                  <MapPin aria-hidden="true" size={18} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Location
                  </span>
                  <span className="text-base text-ink">
                    {business.address.street}, {business.address.city},{" "}
                    {business.address.region}
                  </span>
                </span>
              </div>
            </div>

            {/* 2×2 action grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { href: contactLinks.phone,  icon: Phone,          label: "Call Now"    },
                { href: contactLinks.sms,    icon: MessageSquare,  label: "Text Us"     },
                { href: contactLinks.email,  icon: Mail,           label: "Email Us"    },
                { href: contactLinks.maps,   icon: Navigation,     label: "Directions"  },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-primary/40 bg-white px-3 py-3 text-sm font-medium text-primary transition hover:bg-softpink/40 hover:border-primary"
                >
                  <Icon aria-hidden="true" size={16} />
                  <span className="whitespace-nowrap">{label}</span>
                </a>
              ))}
            </div>

            {/* Full-width Book Appointment button */}
            <a
              href={routes.appointment}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-base font-semibold text-white shadow-softpink transition hover:bg-primary/90 active:scale-[0.98]"
            >
              <CalendarCheck aria-hidden="true" size={18} />
              Book Appointment
            </a>

            {/* Social media */}
            <div className="flex flex-col items-center gap-3 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Follow Us
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={business.socials.instagram.url}
                  aria-label={`Shree Beauty Salon on Instagram (${business.socials.instagram.handle})`}
                  {...externalLinkProps}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary transition hover:bg-softpink/40 hover:border-primary"
                >
                  <InstagramIcon aria-hidden="true" size={20} />
                </a>
                <a
                  href={business.socials.facebook.url}
                  aria-label="Shree Beauty Salon on Facebook"
                  {...externalLinkProps}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary transition hover:bg-softpink/40 hover:border-primary"
                >
                  <FacebookIcon aria-hidden="true" size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* ── Right column — Map ───────────────────────────────── */}
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-3xl border border-gold/50 shadow-cardpink">
              <iframe
                title={`Map showing the location of ${business.name} at ${addressOneLine}`}
                src={contactLinks.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 sm:h-[26rem]"
                allowFullScreen
              />
            </div>
            <p className="text-xs text-muted">
              For turn-by-turn navigation use the Directions button above.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
