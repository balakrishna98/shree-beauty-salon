import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import PricingExplorer from "@/components/services/PricingExplorer";
import { business } from "@/data/business";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Browse Shree Beauty Salon's Charlotte price list: threading from $5, haircuts from $20, facials from $30, hair spa from $100, balayage from $200 and a $500 bridal package.",
  alternates: { canonical: routes.services },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Salon Menu"
        title="Services & Pricing"
        subtitle={`Every service and price below comes straight from the salon's brochure. ${business.appointmentPolicy}.`}
      />
      <section aria-label="Complete services and pricing" className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4">
          <PricingExplorer />
        </div>
      </section>
    </>
  );
}
