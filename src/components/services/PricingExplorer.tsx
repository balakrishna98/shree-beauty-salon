"use client";

import { useMemo, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarPlus, ChevronDown, Download, Eye, Search, X } from "lucide-react";
import Button from "@/components/ui/Button";
import PhotoLightbox from "@/components/shared/PhotoLightbox";
import {
  serviceCategories,
  pricingDisclaimer,
} from "@/data/services";
import {
  photos,
  categoryPhotos,
  serviceItemPhotos,
} from "@/data/photos";
import type { PhotoKey } from "@/data/photos";
import type { ServiceCategory, ServiceItem } from "@/types";
import { routes } from "@/lib/site";

type LightboxState = {
  photo: PhotoKey;
  serviceLabel: string;
  priceLabel: string;
  appointmentHref: string;
} | null;

function PriceCell({ item }: { item: ServiceItem }) {
  if (item.minPrice === null) {
    return (
      <p className="text-sm font-medium italic text-muted">Contact for pricing</p>
    );
  }
  return (
    <p className="text-right font-display text-base text-burgundy">
      ${item.minPrice}
      {item.startingFrom ? (
        <span className="ml-1 align-top text-[11px] font-normal uppercase tracking-wide text-muted">
          and up
        </span>
      ) : null}
    </p>
  );
}

function ViewExampleButton({
  item,
  categoryId,
  onView,
}: {
  item: ServiceItem;
  categoryId: string;
  onView: (state: NonNullable<LightboxState>) => void;
}) {
  const photoKey =
    serviceItemPhotos[item.id] ??
    (categoryPhotos[categoryId] as PhotoKey | undefined);

  const handleClick = useCallback(() => {
    if (!photoKey) return;
    onView({
      photo: photoKey,
      serviceLabel: item.name,
      priceLabel: item.priceLabel,
      appointmentHref: `${routes.appointment}?service=${item.id}`,
    });
  }, [item, photoKey, onView]);

  if (!photoKey) return null;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`View style inspiration for ${item.name}`}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-blush/60 px-3 text-xs font-medium text-burgundy transition-colors hover:border-gold hover:bg-softpink/60"
    >
      <Eye aria-hidden="true" size={13} />
      View example
    </button>
  );
}

export default function PricingExplorer({
  initialCategoryId,
}: {
  initialCategoryId?: string;
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    if (initialCategoryId) {
      return Object.fromEntries(
        serviceCategories.map((category) => [
          category.id,
          category.id !== initialCategoryId,
        ]),
      );
    }
    return {};
  });
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const filtered = useMemo<ServiceCategory[]>(() => {
    const needle = query.trim().toLowerCase();
    return serviceCategories
      .filter(
        (category) =>
          activeCategory === "all" || category.id === activeCategory,
      )
      .map((category) => ({
        ...category,
        items: needle
          ? category.items.filter((item) =>
              `${item.name} ${category.name}`
                .toLowerCase()
                .includes(needle),
            )
          : category.items,
      }))
      .filter((category) => category.items.length > 0);
  }, [query, activeCategory]);

  const hasFilters = query.trim() !== "" || activeCategory !== "all";

  return (
    <div className="flex flex-col gap-8">
      {/* Search + filter bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-gold/45 bg-white p-5 shadow-cardpink sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <label htmlFor="service-search" className="sr-only">
              Search services
            </label>
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search services, e.g. balayage, threading, facial"
              className="min-h-12 w-full rounded-full border border-gold/50 bg-blush/60 pl-11 pr-4 text-sm text-ink placeholder:text-muted/80 focus:border-primary focus:outline-none"
            />
          </div>
          <Button href={routes.priceList} variant="gold" className="shrink-0">
            <Download aria-hidden="true" size={16} />
            Download Price List
          </Button>
        </div>

        <div
          role="group"
          aria-label="Filter services by category"
          className="flex flex-wrap gap-2"
        >
          {[{ id: "all", name: "All Services" }, ...serviceCategories].map(
            (category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-11 rounded-full border px-4 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-gold/60 bg-white text-burgundy hover:bg-softpink/60"
                  }`}
                >
                  {category.name}
                </button>
              );
            },
          )}
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="min-h-11 rounded-full px-4 text-xs font-medium text-primary underline-offset-4 hover:underline sm:text-sm"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gold/60 bg-white p-10 text-center">
          <p className="font-display text-xl text-ink">
            No services match your search.
          </p>
          <p className="mt-2 text-sm text-muted">
            Try a different keyword, or clear the filters to browse the full
            salon menu.
          </p>
          <div className="mt-6">
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
            >
              <X aria-hidden="true" size={15} />
              Clear Filters
            </Button>
          </div>
        </div>
      ) : (
        filtered.map((category) => {
          const isCollapsed = collapsed[category.id] === true;
          const catPhotoKey = categoryPhotos[category.id] as PhotoKey | undefined;
          const catPhoto = catPhotoKey ? photos[catPhotoKey] : null;

          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-heading`}
              className="scroll-mt-36 overflow-hidden rounded-3xl border border-gold/45 bg-white shadow-cardpink"
            >
              {/* Category header with photo */}
              <div className="flex items-stretch border-b border-gold/30 bg-softpink/40">
                {catPhoto ? (
                  <div className="relative hidden w-28 shrink-0 overflow-hidden sm:block">
                    <Image
                      src={catPhoto.src}
                      alt={catPhoto.alt}
                      fill
                      loading="lazy"
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-wrap items-start justify-between gap-3 px-5 py-5 sm:px-7">
                  <div>
                    <h2
                      id={`${category.id}-heading`}
                      className="font-display text-2xl text-ink"
                    >
                      {category.name}
                    </h2>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                      {category.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-expanded={!isCollapsed}
                    aria-controls={`${category.id}-list`}
                    onClick={() =>
                      setCollapsed((previous) => ({
                        ...previous,
                        [category.id]: !isCollapsed,
                      }))
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/60 bg-white px-4 text-xs font-medium text-burgundy sm:text-sm"
                  >
                    {isCollapsed ? "Show prices" : "Hide prices"}
                    <ChevronDown
                      aria-hidden="true"
                      size={15}
                      className={`text-primary transition-transform duration-300 ${
                        isCollapsed ? "" : "rotate-180"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Price rows */}
              <div
                id={`${category.id}-list`}
                hidden={isCollapsed}
                className="px-5 py-4 sm:px-7 sm:py-5"
              >
                <ul>
                  {category.items.map((item, index) => (
                    <li
                      key={item.id}
                      className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 ${
                        index === category.items.length - 1
                          ? ""
                          : "price-row-dashed"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-ink sm:text-base">
                          {item.name}
                        </p>
                        {item.note ? (
                          <p className="text-xs leading-relaxed text-muted">
                            {item.note}
                          </p>
                        ) : null}
                        {item.includes ? (
                          <p className="text-xs leading-relaxed text-muted">
                            Includes {item.includes.join(", ")}.
                          </p>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-3">
                        <ViewExampleButton
                          item={item}
                          categoryId={category.id}
                          onView={setLightbox}
                        />
                        <PriceCell item={item} />
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link
                    href={`${routes.appointment}?category=${category.id}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-magenta"
                  >
                    <CalendarPlus aria-hidden="true" size={16} />
                    Book {category.name}
                  </Link>
                </div>
              </div>
            </section>
          );
        })
      )}

      <div className="rounded-2xl border border-champagne bg-softpink/40 px-5 py-4 text-sm text-burgundy">
        <p>{pricingDisclaimer}</p>
        <p className="mt-1 font-medium">
          The salon operates strictly by appointment only.
        </p>
      </div>

      {/* Photo lightbox */}
      {lightbox ? (
        <PhotoLightbox
          photo={photos[lightbox.photo]}
          serviceLabel={lightbox.serviceLabel}
          priceLabel={lightbox.priceLabel}
          appointmentHref={lightbox.appointmentHref}
          onClose={closeLightbox}
        />
      ) : null}
    </div>
  );
}
