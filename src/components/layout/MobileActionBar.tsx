"use client";

import Link from "next/link";
import { CalendarHeart, MapPin, Phone } from "lucide-react";
import { business, contactLinks } from "@/data/business";

export default function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/40 bg-ivory/97 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <nav
        aria-label="Quick actions"
        className="mx-auto grid max-w-md grid-cols-3"
      >
        <a
          href={contactLinks.phone}
          aria-label={`Call ${business.contactPerson} at ${business.phoneDisplay}`}
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium text-burgundy"
        >
          <Phone aria-hidden="true" size={19} />
          Call
        </a>
        <a
          href={contactLinks.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 border-x border-gold/30 py-2 text-[11px] font-medium text-burgundy"
        >
          <MapPin aria-hidden="true" size={19} />
          Directions
        </a>
        <Link
          href="/appointment"
          className="flex min-h-14 flex-col items-center justify-center gap-0.5 bg-primary py-2 text-[11px] font-semibold text-white"
        >
          <CalendarHeart aria-hidden="true" size={19} />
          Book Now
        </Link>
      </nav>
    </div>
  );
}
