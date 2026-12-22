"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { CornerFlorals, GoldArc, Peony, LeafSprig } from "@/components/shared/floral";
import { business } from "@/data/business";
import { photos } from "@/data/photos";

const heroPhoto = photos.hero;

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-blush"
    >
      <CornerFlorals position="top-left" className="hidden md:block" />
      <CornerFlorals position="bottom-right" className="hidden md:block" />
      <Peony
        size={150}
        palette="blush"
        className="pointer-events-none absolute -left-16 top-24 opacity-25 md:opacity-40"
      />
      <LeafSprig
        size={140}
        className="pointer-events-none absolute -right-8 top-8 opacity-50"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2 lg:gap-6 lg:py-24">
        {/* Text column */}
        <motion.div className="relative z-10 flex flex-col items-start gap-6 bg-ivory/80 py-6 lg:bg-transparent lg:py-0">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-primary sm:text-xs"
          >
            <Sparkles aria-hidden="true" size={14} />
            Premium Hair &amp; Beauty Salon in Charlotte
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...fade(0.1)}
            className="font-display text-4xl leading-[1.1] text-ink sm:text-5xl lg:text-6xl"
          >
            Where the
            <span className="block font-script text-5xl leading-[1.15] text-primary sm:text-6xl lg:text-7xl">
              Beauty
            </span>
            Begins
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="max-w-xl text-base leading-relaxed text-muted"
          >
            From beautiful haircuts and vibrant color to refreshing facials and
            bridal makeup, discover personalized beauty services at{" "}
            {business.shortName}.
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-wrap gap-3">
            <Button href="/appointment" size="lg">
              <CalendarCheck aria-hidden="true" size={18} />
              Book Appointment
            </Button>
            <Button href="/services" variant="outline" size="lg">
              Explore Services
            </Button>
          </motion.div>

          <motion.ul
            {...fade(0.4)}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
          >
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              {business.appointmentPolicy}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              {business.cityLine}
            </li>
          </motion.ul>
        </motion.div>

        {/* Photo column */}
        <motion.div
          {...fade(0.15)}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute inset-0 -rotate-2 rounded-[2.5rem] border border-gold/40 bg-white/40" />
          <div className="relative aspect-4/5 overflow-hidden rounded-[2.5rem] border border-gold/50 shadow-softpink">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <GoldArc className="pointer-events-none absolute -bottom-4 -left-6 h-24 w-64 opacity-70" />
          <Peony
            size={92}
            palette="pink"
            className="pointer-events-none absolute -bottom-8 -right-6 opacity-90"
          />
        </motion.div>
      </div>
    </section>
  );
}
