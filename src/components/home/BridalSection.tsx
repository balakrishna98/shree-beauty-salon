import Image from "next/image";
import { Check, CalendarHeart } from "lucide-react";
import Button from "@/components/ui/Button";
import { CornerFlorals, GoldArc, Peony } from "@/components/shared/floral";
import { photos } from "@/data/photos";

const includes = ["Bridal Makeup", "Hairstyle", "Saree Draping"] as const;
const bridalPhoto = photos.bridal;

export default function BridalSection() {
  return (
    <section
      aria-labelledby="bridal-heading"
      className="relative overflow-hidden bg-blush py-16 sm:py-20"
    >
      <CornerFlorals position="top-right" className="hidden md:block" />
      <Peony
        size={170}
        palette="blush"
        className="pointer-events-none absolute -left-20 bottom-10 opacity-25"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        {/* Photo */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-0 rotate-2 rounded-[2.5rem] border border-gold/40 bg-white/50" />
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-gold/50 shadow-softpink">
            <Image
              src={bridalPhoto.src}
              alt={bridalPhoto.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <GoldArc flip className="pointer-events-none absolute -bottom-4 -right-6 h-24 w-64 opacity-70" />
        </div>

        {/* Content */}
        <div className="relative rounded-3xl border border-gold/50 bg-ivory p-6 shadow-cardpink sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">
            Bridal &amp; Occasions
          </p>
          <h2
            id="bridal-heading"
            className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl"
          >
            Your Special Day,
            <span className="block font-script text-4xl text-primary sm:text-5xl">
              Your Perfect Look
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Celebrate your special occasion with our complete bridal beauty
            package.
          </p>

          <div className="mt-6 rounded-2xl border border-champagne bg-softpink/40 p-5">
            <p className="font-display text-xl text-ink">Bridal Package</p>
            <p className="mt-1 text-3xl font-medium text-primary">$500</p>
            <p className="mt-4 text-sm font-medium uppercase tracking-wide text-burgundy">
              Includes
            </p>
            <ul className="mt-2 space-y-2">
              {includes.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted">
                  <Check aria-hidden="true" size={15} className="text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/appointment?service=bridal-package" size="lg">
              <CalendarHeart aria-hidden="true" size={18} />
              Request Bridal Appointment
            </Button>
            <Button href="/services#makeup-hair" variant="outline" size="lg">
              View Pricing
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
