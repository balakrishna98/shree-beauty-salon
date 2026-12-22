import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { photos, categoryPhotos } from "@/data/photos";
import type { PhotoKey } from "@/data/photos";

export default function ServiceCard({
  href,
  title,
  description,
  priceLabel,
  categoryId,
  photoOverride,
}: {
  href: string;
  title: string;
  description: string;
  priceLabel: string;
  categoryId: string;
  photoOverride?: PhotoKey;
}) {
  const photoKey = photoOverride ?? categoryPhotos[categoryId];
  const photo = photoKey ? photos[photoKey] : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/45 bg-white shadow-cardpink transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-softpink">
      <div className="relative aspect-square overflow-hidden">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-blush via-softpink/60 to-ivory" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl text-ink">{title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted">{description}</p>
        <p className="text-sm font-medium text-primary">{priceLabel}</p>
        <Link
          href={href}
          className="mt-1 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-gold/70 px-5 text-sm font-medium text-burgundy transition-colors hover:border-gold hover:bg-softpink/60"
        >
          View Pricing
          <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </article>
  );
}
