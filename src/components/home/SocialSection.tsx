import {  } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/shared/SocialIcons";
import SectionHeading from "@/components/shared/SectionHeading";
import Button from "@/components/ui/Button";
import { business, externalLinkProps } from "@/data/business";

export default function SocialSection() {
  return (
    <section
      aria-labelledby="social-heading"
      className="relative overflow-hidden bg-ivory py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          eyebrow="Join Us"
          title={<span id="social-heading">Follow Our Beauty Journey</span>}
          subtitle={`See fresh looks, festive styles and salon updates on Instagram ${business.socials.instagram.handle} and Facebook.`}
        />
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={business.socials.instagram.url} variant="primary" size="lg">
            <InstagramIcon aria-hidden="true" size={18} />
            {business.socials.instagram.handle}
          </Button>
          <Button href={business.socials.facebook.url} variant="outline" size="lg">
            <FacebookIcon aria-hidden="true" size={18} />
            View Our Facebook Page
          </Button>
        </div>
        <p className="mt-6 text-center text-xs text-muted">
          External profiles open in a new tab (
          <a href={business.socials.instagram.url} {...externalLinkProps} className="underline underline-offset-4">
            Instagram
          </a>
          ,{" "}
          <a href={business.socials.facebook.url} {...externalLinkProps} className="underline underline-offset-4">
            Facebook
          </a>
          ).
        </p>
      </div>
    </section>
  );
}
