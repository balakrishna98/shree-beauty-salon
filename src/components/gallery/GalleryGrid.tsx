"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  photos,
  galleryPhotoKeys,
  galleryPhotoCategoryMap,
} from "@/data/photos";
import type { GalleryPhotoCategory, PhotoEntry } from "@/data/photos";

const categories: { id: GalleryPhotoCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bridal-makeup", label: "Bridal & Occasions" },
  { id: "haircuts", label: "Haircuts & Styling" },
  { id: "hair-color", label: "Hair Color & Treatments" },
  { id: "beauty-services", label: "Beauty Services" },
];

export default function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryPhotoCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visible = useMemo<PhotoEntry[]>(() => {
    const keys =
      filter === "all"
        ? galleryPhotoKeys
        : (galleryPhotoCategoryMap[filter] ?? galleryPhotoKeys);
    return keys.map((key) => photos[key]);
  }, [filter]);

  const close = useCallback(() => setLightboxIndex(null), []);
  const showPrevious = useCallback(
    () =>
      setLightboxIndex((index) =>
        index === null ? null : (index - 1 + visible.length) % visible.length,
      ),
    [visible.length],
  );
  const showNext = useCallback(
    () =>
      setLightboxIndex((index) =>
        index === null ? null : (index + 1) % visible.length,
      ),
    [visible.length],
  );

  const handleTouchStart = useCallback((event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }, []);
  const handleTouchEnd = useCallback(
    (event: React.TouchEvent) => {
      const startX = touchStartX.current;
      touchStartX.current = null;
      if (startX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? startX;
      const delta = endX - startX;
      if (Math.abs(delta) < 48) return;
      if (delta < 0) showNext();
      else showPrevious();
    },
    [showNext, showPrevious],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, close, showPrevious, showNext]);

  const active = lightboxIndex === null ? null : visible[lightboxIndex] ?? null;

  return (
    <div className="flex flex-col gap-8">
      {/* AI disclaimer — prominent, near first image */}

      {/* Category filters */}
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="flex flex-wrap justify-center gap-2"
      >
        {categories.map((category) => {
          const isActive = filter === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setFilter(category.id);
                setLightboxIndex(null);
              }}
              className={`min-h-11 rounded-full border px-5 text-sm font-medium tracking-wide transition-colors ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-gold/60 bg-white text-burgundy hover:bg-softpink/60"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Masonry grid */}
      {visible.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-gold/60 bg-white p-10 text-center text-sm text-muted">
          No pieces in this category yet.
        </p>
      ) : (
        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
          {visible.map((item, index) => (
            <li key={item.key} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full view: ${item.caption}`}
                className="group block w-full overflow-hidden rounded-3xl border border-gold/45 bg-white text-left shadow-cardpink transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-softpink"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="px-4 py-3 text-sm font-medium text-burgundy">
                  {item.caption}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Lightbox */}
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-90 flex items-center justify-center bg-burgundy/90 p-4"
          onClick={close}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="relative max-h-full w-full max-w-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-square max-h-[80vh] w-full overflow-hidden rounded-3xl border border-champagne/60 bg-ivory">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <p className="mt-2 text-center text-sm text-ivory">{active.caption}</p>

            {/* Close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="absolute -top-2 right-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne/70 bg-burgundy text-ivory sm:-right-2 sm:-top-4"
            >
              <X aria-hidden="true" size={20} />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/70 bg-burgundy/90 text-ivory"
            >
              <ChevronLeft aria-hidden="true" size={22} />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/70 bg-burgundy/90 text-ivory"
            >
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
