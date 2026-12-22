import type { AppointmentDraft } from "@/types";
import { business, contactLinks } from "@/data/business";

/** Today's date (YYYY-MM-DD) in the salon's America/New_York timezone. */
export function salonToday(): string {
  const formatted = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return formatted;
}

export function formatDateLong(value: string): string {
  if (!value) return "—";
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function formatTimeLabel(value: string): string {
  if (!value) return "—";
  const [hours, minutes] = value.split(":").map(Number);
  if (Number.isNaN(hours)) return value;
  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  const minuteLabel = (minutes ?? 0).toString().padStart(2, "0");
  return `${displayHour}:${minuteLabel} ${period}`;
}

export function estimateSummary(draft: Pick<AppointmentDraft, "services">): {
  total: number | null;
  hasStartingFrom: boolean;
  hasQuoteOnly: boolean;
} {
  const priced = draft.services.filter(
    (item) => typeof item.minPrice === "number",
  );
  return {
    total: priced.length
      ? priced.reduce((sum, item) => sum + (item.minPrice ?? 0), 0)
      : null,
    hasStartingFrom: draft.services.some((item) => item.startingFrom),
    hasQuoteOnly: draft.services.some((item) => item.minPrice === null),
  };
}

/**
 * Builds the plain-text appointment request that is shared through the
 * salon's SMS and email channels. Shilpa confirms availability manually
 * because the salon operates strictly by appointment.
 */
export function buildRequestMessage(draft: AppointmentDraft): string {
  const services = draft.services.length
    ? draft.services
        .map(
          (item) =>
            `- ${item.name}${
              item.minPrice === null
                ? " (contact for pricing)"
                : ` (${item.priceLabel}${item.startingFrom ? ", starting price" : ""})`
            }`,
        )
        .join("\n")
    : "- None selected";

  const estimate = estimateSummary(draft);
  const estimateText =
    estimate.total === null
      ? "Contact for pricing"
      : `$${estimate.total}${estimate.hasStartingFrom ? " and up" : ""}${
          estimate.hasQuoteOnly ? " (some services need a quote)" : ""
        } (estimate only)`;

  return [
    "Hello Shilpa,",
    "",
    "I would like to request an appointment at Shree Beauty Salon.",
    "",
    `Name: ${draft.fullName || "—"}`,
    `Phone: ${draft.phone || "—"}`,
    draft.email ? `Email: ${draft.email}` : "",
    "",
    "Selected Services:",
    services,
    "",
    `Preferred Date: ${draft.preferredDate || "—"}`,
    `Preferred Time: ${draft.preferredTime || "—"}`,
    draft.alternateDate ? `Alternate Date: ${draft.alternateDate}` : "",
    `Estimated Price: ${estimateText}`,
    draft.instructions ? `Special Instructions: ${draft.instructions}` : "",
    draft.notes ? `Additional Notes: ${draft.notes}` : "",
    "",
    "Please confirm the availability.",
    "",
    "Thank you.",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export function smsLinkFor(draft: AppointmentDraft): string {
  return contactLinks.smsWithBody(buildRequestMessage(draft));
}

export function emailLinkFor(draft: AppointmentDraft): string {
  return contactLinks.emailWithSubject(
    "Appointment Request — Shree Beauty Salon",
    buildRequestMessage(draft),
  );
}

export function callLink(): string {
  return contactLinks.phone;
}

export const salonSignature = {
  person: business.contactPerson,
  phone: business.phoneDisplay,
  email: business.email,
};
