import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/booking/PrintButton";
import ShreeLogo from "@/components/shared/ShreeLogo";
import {
  serviceCategories,
  pricingDisclaimer,
} from "@/data/services";
import { business } from "@/data/business";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Price List",
  description:
    "Printable Shree Beauty Salon price list for Charlotte, NC — threading, waxing, haircuts, facials, hair spa, color and bridal packages.",
  alternates: { canonical: routes.priceList },
  robots: { index: false, follow: true },
};

export default function PriceListPage() {
  return (
    <section aria-label="Printable price list" className="bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4">
        <div className="print:hidden">
          <Link
            href={routes.services}
            className="text-sm text-primary underline underline-offset-4"
          >
            ← Back to Services &amp; Pricing
          </Link>
          <h1 className="mt-4 font-display text-3xl text-ink">Salon Price List</h1>
          <p className="mt-2 text-sm text-muted">
            Use the button below to print this page or save it as a PDF. When the
            original brochure file is available, it can be linked here instead.
          </p>
          <div className="mt-5">
            <PrintButton />
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-gold/50 bg-white p-6 shadow-cardpink sm:p-10 print:border-0 print:shadow-none">
          <header className="flex flex-col items-center gap-3 border-b border-gold/40 pb-6 text-center">
            <ShreeLogo />
            <h2 className="font-display text-2xl text-ink">{business.name}</h2>
            <p className="font-script text-2xl text-primary">{business.tagline}</p>
            <p className="text-xs text-muted">
              {business.address.street}, {business.address.city},{" "}
              {business.address.region} • {business.phoneDisplay} •{" "}
              {business.email}
            </p>
            <p className="text-xs font-medium text-burgundy">
              {business.appointmentPolicy}
            </p>
          </header>

          {serviceCategories.map((category) => (
            <section
              key={category.id}
              aria-labelledby={`print-${category.id}`}
              className="mt-7 break-inside-avoid"
            >
              <h3
                id={`print-${category.id}`}
                className="font-display text-lg text-primary"
              >
                {category.name}
              </h3>
              <ul className="mt-2">
                {category.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-baseline justify-between gap-6 border-b border-dashed border-gold/40 py-1.5 text-sm"
                  >
                    <span className="text-ink">
                      {item.name}
                      {item.includes ? (
                        <span className="block text-xs text-muted">
                          Includes {item.includes.join(", ")}.
                        </span>
                      ) : null}
                    </span>
                    <span className="shrink-0 font-medium text-burgundy">
                      {item.priceLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <footer className="mt-8 border-t border-gold/40 pt-4 text-xs text-muted">
            <p>{pricingDisclaimer}</p>
            <p className="mt-1">
              {business.appointmentPolicy}. Contact {business.contactPerson} at{" "}
              {business.phoneDisplay} to book.
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}
