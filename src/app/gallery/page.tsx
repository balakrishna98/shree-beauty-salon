import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import Button from "@/components/ui/Button";
import { InstagramIcon, FacebookIcon } from "@/components/shared/SocialIcons";
import { business } from "@/data/business";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse Shree Beauty Salon's style inspiration gallery — haircuts, hair color, highlights, hairstyles, bridal makeup and beauty services in Charlotte, NC.",
  alternates: { canonical: routes.gallery },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Style Inspiration"
        title="Beauty Gallery"
        subtitle="Browse our style inspiration gallery. Book an appointment with Shilpa to create your perfect look."
      />
      <section aria-label="Gallery" className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <GalleryGrid />
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={business.socials.instagram.url} size="lg">
              <InstagramIcon size={18} />
              Follow Us on Instagram
            </Button>
            <Button href={business.socials.facebook.url} variant="outline" size="lg">
              <FacebookIcon size={18} />
              View Our Facebook Page
            </Button>
          </div>
          <p className="mt-4 text-center text-sm text-muted">
            {business.socials.instagram.handle}
          </p>
        </div>
      </section>
    </>
  );
}
