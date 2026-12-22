import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, Phone, Sparkles } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import Button from "@/components/ui/Button";
import { CornerFlorals, Peony, LeafSprig, GoldArc } from "@/components/shared/floral";
import { business, contactLinks } from "@/data/business";
import { photos } from "@/data/photos";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Welcome to Shree Beauty Salon LLC in Charlotte, NC — personalized haircuts, hair color, facials and bridal makeup by appointment with Shilpa.",
  alternates: { canonical: routes.about },
};

const specialties = [
  "Haircuts & styling for every length",
  "Hair color, highlights & balayage",
  "Threading, waxing & facials",
  "Hair spa & nourishing treatments",
  "Makeup, saree draping & bridal packages",
];

const aboutPhoto = photos.curls;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Salon"
        title="About Shree Beauty Salon"
        subtitle={`${business.tagline} — personalized hair, beauty and makeup services in ${business.address.city}, ${business.address.region}.`}
      />

      <section
        aria-labelledby="story-heading"
        className="relative overflow-hidden bg-ivory py-14 sm:py-20"
      >
        <CornerFlorals position="bottom-left" className="hidden md:block" />
        <Peony
          size={140}
          palette="blush"
          className="pointer-events-none absolute -right-16 top-24 opacity-25"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
          {/* Photo */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute inset-0 -rotate-2 rounded-[2.5rem] border border-gold/40 bg-white/40" />
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-gold/50 shadow-softpink">
              <Image
                src={aboutPhoto.src}
                alt={aboutPhoto.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
                priority
              />
            </div>
            <GoldArc
              className="pointer-events-none absolute -bottom-4 -left-6 h-24 w-64 opacity-70"
            />
            <LeafSprig
              size={110}
              className="pointer-events-none absolute -bottom-6 -left-4 opacity-90"
            />
          </div>

          {/* Text */}
          <div className="flex flex-col items-start gap-5">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">
              Our Story
            </p>
            <h2
              id="story-heading"
              className="font-display text-3xl leading-tight text-ink sm:text-4xl"
            >
              Welcome to {business.name}
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Welcome to {business.name}, your destination for personalized
              hair, beauty and makeup services in {business.address.city},{" "}
              {business.address.region}.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Whether you are looking for a fresh haircut, vibrant hair color, a
              refreshing facial or a complete bridal makeover, we are here to
              help you look and feel your best.
            </p>
            <p className="text-base leading-relaxed text-muted">
              From everyday beauty care to special occasions, our services are
              tailored to your individual preferences.
            </p>

            <div className="w-full rounded-2xl border border-champagne bg-softpink/40 p-5">
              <p className="font-display text-lg text-ink">What We Offer</p>
              <ul className="mt-3 space-y-2">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-burgundy"
                  >
                    <Sparkles
                      aria-hidden="true"
                      size={15}
                      className="mt-0.5 text-gold"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="rounded-2xl border border-gold/50 bg-white px-4 py-3 text-sm text-burgundy">
              {business.appointmentPolicy}. Contact {business.contactPerson} to
              schedule your next appointment.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href={contactLinks.phone} size="lg">
                <Phone aria-hidden="true" size={17} />
                Contact {business.contactPerson}
              </Button>
              <Button href={routes.services} variant="outline" size="lg">
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="visit-heading"
        className="bg-blush py-14 sm:py-16"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 text-center">
          <h2
            id="visit-heading"
            className="font-display text-2xl text-ink sm:text-3xl"
          >
            Visit Us in Charlotte
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            {business.address.street}
            <br />
            {business.address.city}, {business.address.region}
          </p>
          <Button href={routes.appointment} size="lg">
            <CalendarCheck aria-hidden="true" size={18} />
            Request an Appointment
          </Button>
        </div>
      </section>
    </>
  );
}
