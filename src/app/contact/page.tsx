import type { Metadata } from "next";
import { CalendarCheck, Mail, MapPin, MessageSquare, Navigation, Phone,  } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/shared/SocialIcons";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/ui/Button";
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
    "Contact Shilpa at Shree Beauty Salon in Charlotte, NC. Call 704-819-4212, email shreebeautyclt@gmail.com or request an appointment — by appointment only.",
  alternates: { canonical: routes.contact },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="We'd Love to Hear From You"
        title="Contact Us"
        subtitle={`${business.appointmentPolicy} — reach ${business.contactPerson} to schedule your visit.`}
      />

      <section aria-labelledby="contact-details" className="relative overflow-hidden bg-ivory py-12 sm:py-16">
        <Peony size={150} palette="blush" className="pointer-events-none absolute -left-16 top-16 opacity-25" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 id="contact-details" className="font-display text-2xl text-ink sm:text-3xl">
              {business.name}
            </h2>
            <p className="text-base text-muted">
              Contact {business.contactPerson} — we return messages as soon as
              the salon schedule allows.
            </p>

            <ul className="flex flex-col gap-4 rounded-3xl border border-gold/45 bg-white p-6 shadow-cardpink">
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" size={18} className="text-primary" />
                <a href={contactLinks.phone} className="min-h-8 text-base font-medium text-ink underline-offset-4 hover:text-primary hover:underline">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" size={18} className="text-primary" />
                <a href={contactLinks.email} className="min-h-8 text-base text-ink underline-offset-4 hover:text-primary hover:underline">
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" size={18} className="mt-1 text-primary" />
                <span className="text-base text-ink">
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.region}
                </span>
              </li>
              <li className="rounded-full border border-champagne bg-softpink/50 px-4 py-1.5 text-sm font-medium text-burgundy">
                {business.appointmentPolicy}
              </li>
            </ul>

            <div className="flex flex-wrap gap-3">
              <Button href={contactLinks.phone} size="lg">
                <Phone aria-hidden="true" size={17} />
                Call Now
              </Button>
              <Button href={contactLinks.sms} variant="burgundy" size="lg">
                <MessageSquare aria-hidden="true" size={17} />
                Send Text Message
              </Button>
              <Button href={contactLinks.email} variant="gold" size="lg">
                <Mail aria-hidden="true" size={17} />
                Send Email
              </Button>
              <Button href={contactLinks.maps} variant="outline" size="lg">
                <Navigation aria-hidden="true" size={17} />
                Get Directions
              </Button>
              <Button href={routes.appointment} variant="primary" size="lg">
                <CalendarCheck aria-hidden="true" size={17} />
                Request Appointment
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button href={business.socials.instagram.url} variant="outline">
                <InstagramIcon aria-hidden="true" size={16} />
                {business.socials.instagram.handle}
              </Button>
              <Button href={business.socials.facebook.url} variant="outline">
                <FacebookIcon aria-hidden="true" size={16} />
                {business.socials.facebook.label}
              </Button>
            </div>
            <p className="text-xs text-muted">
              External profiles open in a new tab (
              <a href={business.socials.instagram.url} {...externalLinkProps} className="underline underline-offset-4">
                Instagram
              </a>
              ,{" "}
              <a href={business.socials.facebook.url} {...externalLinkProps} className="underline underline-offset-4">
                Facebook
              </a>
              ).
            </p>
          </div>

          <div className="flex flex-col gap-4">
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
              Map embed loads directly from Google Maps and does not require an
              API key. For turn-by-turn navigation use the Get Directions
              button.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
