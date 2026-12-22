/**
 * Central source of truth for salon contact information.
 * Update this file (never individual components) when details change.
 */
export const business = {
  name: "Shree Beauty Salon LLC",
  shortName: "Shree Beauty Salon",
  tagline: "Where the Beauty Begins",
  category: "Professional Hair, Beauty and Makeup Services",
  contactPerson: "Shilpa",
  phoneDisplay: "704-819-4212",
  phoneInternational: "+17048194212",
  email: "shreebeautyclt@gmail.com",
  address: {
    street: "1915 Arbor Vista Dr",
    city: "Charlotte",
    region: "NC",
    country: "United States",
  },
  appointmentPolicy: "By Appointment Only",
  cityLine: "Charlotte, NC",
  socials: {
    instagram: {
      label: "Instagram",
      handle: "@shreebeautyclt",
      url: "https://www.instagram.com/shreebeautyclt/",
    },
    facebook: {
      label: "Facebook",
      handle: "ShreeBeautyCLT",
      url: "https://www.facebook.com/ShreeBeautyCLT/",
    },
  },
} as const;

export const contactLinks = {
  phone: `tel:${business.phoneInternational}`,
  sms: `sms:${business.phoneInternational}`,
  smsWithBody: (body: string) =>
    `sms:${business.phoneInternational}?body=${encodeURIComponent(body)}`,
  email: `mailto:${business.email}`,
  emailWithSubject: (subject: string, body: string) =>
    `mailto:${business.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`,
  maps: "https://www.google.com/maps/search/?api=1&query=1915%20Arbor%20Vista%20Dr%2C%20Charlotte%2C%20NC",
  mapsEmbed:
    "https://www.google.com/maps?q=1915%20Arbor%20Vista%20Dr%2C%20Charlotte%2C%20NC&output=embed",
} as const;

export const addressOneLine = `${business.address.street}, ${business.address.city}, ${business.address.region}`;

export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
