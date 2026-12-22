"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarPlus, X } from "lucide-react";
import type { PhotoEntry } from "@/data/photos";

export type PhotoLightboxProps = {
  photo: PhotoEntry;
  serviceLabel: string;
  priceLabel: string;
  appointmentHref: string;
  onClose: () => void;
};

export default function PhotoLightbox({
  photo,
  serviceLabel,
  priceLabel,
  appointmentHref,
  onClose,
}: PhotoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  const stop = useCallback<React.MouseEventHandler>(
    (event) => event.stopPropagation(),
    [],
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Style inspiration: ${serviceLabel}`}
      className="fixed inset-0 z-90 flex items-center justify-center bg-burgundy/88 p-4"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-champagne/60 bg-ivory shadow-softpink"
        onClick={stop}
      >
        <button
          type="button"
          ref={closeRef}
          onClick={onClose}
          aria-label="Close style inspiration"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-white/90 text-primary"
        >
          <X aria-hidden="true" size={18} />
        </button>

        <div className="relative aspect-square max-h-[55vh] w-full overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 640px) 32rem, 100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-lg text-ink">{serviceLabel}</h3>
              <p className="mt-0.5 text-sm font-medium text-primary">{priceLabel}</p>
            </div>
          </div>
          <Link
            href={appointmentHref}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-magenta"
            onClick={onClose}
          >
            <CalendarPlus aria-hidden="true" size={16} />
            Book This Service
          </Link>
        </div>
      </div>
    </div>
  );
}
