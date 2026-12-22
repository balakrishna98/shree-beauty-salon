import type { Metadata, Viewport } from "next";
import { Great_Vibes, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import BackToTop from "@/components/layout/BackToTop";
import { JsonLd } from "@/components/shared/JsonLd";
import { business, addressOneLine } from "@/data/business";
import { siteOrigin, routes } from "@/lib/site";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default:
      "Shree Beauty Salon LLC | Hair & Beauty Salon in Charlotte, NC",
    template: "%s | Shree Beauty Salon LLC",
  },
  description:
    "Discover haircuts, hair color, threading, waxing, facials, hair spa and bridal makeup at Shree Beauty Salon in Charlotte, NC. Book an appointment with Shilpa.",
  applicationName: business.name,
  keywords: [
    "Shree Beauty Salon Charlotte",
    "Indian beauty salon Charlotte NC",
    "Indian hair salon Charlotte",
    "Women's haircut Charlotte",
    "Eyebrow threading Charlotte",
    "Indian bridal makeup Charlotte",
    "Saree draping Charlotte",
    "Hair spa Charlotte",
    "Keratin treatment Charlotte",
    "Balayage Charlotte",
    "Facial services Charlotte",
    "U-cut haircut Charlotte",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: business.name,
    title: "Shree Beauty Salon LLC | Hair & Beauty Salon in Charlotte, NC",
    description:
      "Haircuts, hair color, threading, waxing, facials, hair spa and bridal makeup in Charlotte, NC. By appointment only — book with Shilpa.",
    url: siteOrigin,
    images: [
      {
        url: "/images/logo/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Shree Beauty Salon — Where the Beauty Begins",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF5F7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BeautySalon",
            name: business.name,
            slogan: business.tagline,
            description:
              "Professional hair, beauty and makeup services in Charlotte, North Carolina, including haircuts, hair color, threading, waxing, facials, hair spa and bridal packages.",
            url: siteOrigin,
            telephone: business.phoneInternational,
            email: business.email,
            priceRange: "$5 - $500",
            address: {
              "@type": "PostalAddress",
              streetAddress: business.address.street,
              addressLocality: business.address.city,
              addressRegion: business.address.region,
              addressCountry: "US",
            },
            addressString: addressOneLine,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "appointments",
              telephone: business.phoneInternational,
              email: business.email,
              availableLanguage: ["English", "Hindi", "Telugu"],
            },
            sameAs: [
              business.socials.instagram.url,
              business.socials.facebook.url,
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Beauty Services",
              itemListElement: [
                "Threading",
                "Waxing",
                "Haircuts & Styling",
                "Men's Haircuts",
                "Makeup & Hair",
                "Facials",
                "Tinting",
                "Hair Color & Highlights",
                "Hair Treatments",
                "Hair Spa",
              ].map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            },
            mainEntityOfPage: siteOrigin + routes.home,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary focus:shadow-softpink"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1 pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <BackToTop />
      </body>
    </html>
  );
}
