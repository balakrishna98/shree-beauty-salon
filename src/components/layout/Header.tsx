"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/shared/SocialIcons";
import ShreeLogo from "@/components/shared/ShreeLogo";
import Button from "@/components/ui/Button";
import { mainNavLinks } from "@/lib/nav";
import { business, contactLinks, externalLinkProps } from "@/data/business";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-burgundy text-ivory">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-[11px] font-medium tracking-wide sm:text-xs">
          <span>{business.appointmentPolicy}</span>
          <span aria-hidden="true" className="text-champagne">•</span>
          <span>{business.cityLine}</span>
          <span aria-hidden="true" className="text-champagne">•</span>
          <a
            href={contactLinks.phone}
            className="underline decoration-champagne/60 underline-offset-4 hover:text-softpink"
          >
            {business.phoneDisplay}
          </a>
          <span className="hidden items-center gap-3 sm:flex">
            <a
              href={business.socials.instagram.url}
              aria-label={`Shree Beauty Salon on Instagram (${business.socials.instagram.handle})`}
              {...externalLinkProps}
              className="hover:text-softpink"
            >
              <InstagramIcon aria-hidden="true" size={15} />
            </a>
            <a
              href={business.socials.facebook.url}
              aria-label="Shree Beauty Salon on Facebook"
              {...externalLinkProps}
              className="hover:text-softpink"
            >
              <FacebookIcon aria-hidden="true" size={15} />
            </a>
          </span>
        </div>
      </div>

      {/* Main nav bar */}
      <div
        className={`border-b border-gold/30 bg-ivory/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-cardpink" : ""
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 lg:gap-8">

          {/* ── LOGO + BRAND TEXT ───────────────────────────────────────── */}
          <Link
            href="/"
            className="flex items-center gap-2 lg:gap-3"
            aria-label="Shree Beauty Salon — home"
          >
            {/* Original logo mark — no frame, no background, no border */}
            <ShreeLogo priority />

            {/* Brand text to the right of the mark */}
            <span className="flex flex-col leading-tight">
              {/* "Shree" — elegant pink cursive */}
              <span className="font-script text-xl leading-none text-primary sm:text-2xl lg:text-3xl">
                Shree
              </span>
              {/* "BEAUTY SALON LLC" — always at least 10px */}
              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.15em] text-ink sm:tracking-[0.20em] lg:text-[11px]">
                Beauty Salon LLC
              </span>
            </span>
          </Link>

          {/* ── DESKTOP NAV ─────────────────────────────────────────────── */}
          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {mainNavLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex min-h-11 items-center text-sm font-medium transition-colors ${
                        active
                          ? "text-primary"
                          : "text-ink/80 hover:text-primary"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-1 bottom-2 h-px origin-left bg-gold transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <Button href="/appointment">Book Appointment</Button>
          </div>

          {/* ── MOBILE CONTROLS ─────────────────────────────────────────── */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={contactLinks.phone}
              aria-label={`Call Shilpa at ${business.phoneDisplay}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-white text-primary"
            >
              <Phone aria-hidden="true" size={18} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-white text-primary"
            >
              {menuOpen ? (
                <X aria-hidden="true" size={20} />
              ) : (
                <Menu aria-hidden="true" size={20} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── MOBILE DRAWER ─────────────────────────────────────────────── */}
      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[104px] z-40 overflow-y-auto bg-ivory/98 backdrop-blur lg:hidden"
      >
        <nav aria-label="Mobile navigation" className="px-6 pt-6">
          {/* Logo repeated in drawer header */}
          <div className="mb-6 flex items-center gap-3 border-b border-gold/20 pb-6">
            <ShreeLogo />
            <span className="flex flex-col leading-tight">
              <span className="font-script text-2xl text-primary">Shree</span>
              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.20em] text-ink">
                Beauty Salon LLC
              </span>
            </span>
          </div>

          <ul className="flex flex-col divide-y divide-gold/20">
            {mainNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center font-display text-lg text-ink hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 pb-10">
            <Button href="/appointment" size="lg" className="w-full">
              Book Appointment
            </Button>
            <Button
              href={contactLinks.phone}
              variant="outline"
              size="lg"
              className="w-full"
            >
              Call {business.phoneDisplay}
            </Button>
            <div className="flex items-center justify-center gap-6 pt-2">
              <a
                href={business.socials.instagram.url}
                aria-label={`Instagram ${business.socials.instagram.handle}`}
                {...externalLinkProps}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-primary"
              >
                <InstagramIcon aria-hidden="true" size={18} />
              </a>
              <a
                href={business.socials.facebook.url}
                aria-label="Shree Beauty Salon on Facebook"
                {...externalLinkProps}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-primary"
              >
                <FacebookIcon aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
