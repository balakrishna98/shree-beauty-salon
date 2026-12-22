"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Trash2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { business } from "@/data/business";
import {
  serviceCategories,
  findItem,
} from "@/data/services";
import {
  buildRequestMessage,
  emailLinkFor,
  estimateSummary,
  formatDateLong,
  formatTimeLabel,
  salonToday,
  smsLinkFor,
} from "@/lib/appointment";
import type { ServiceItem } from "@/types";

const steps = [
  { id: 1, label: "Select Services" },
  { id: 2, label: "Preferred Appointment" },
  { id: 3, label: "Customer Details" },
  { id: 4, label: "Review Request" },
] as const;

const stepFields: Record<number, (keyof FormValues)[]> = {
  1: [],
  2: ["preferredDate", "preferredTime", "alternateDate", "instructions"],
  3: ["fullName", "phone", "email", "notes"],
  4: [],
};

type FormValues = {
  preferredDate: string;
  preferredTime: string;
  alternateDate: string;
  instructions: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
};

function buildSchema(today: string) {
  return z
    .object({
      preferredDate: z
        .string()
        .min(1, "Please choose a preferred date.")
        .refine((value) => value >= today, {
          message: "Please choose today or a future date.",
        }),
      preferredTime: z.string().min(1, "Please choose a preferred time."),
      alternateDate: z
        .string()
        .refine((value) => value === "" || value >= today, {
          message: "The alternate date cannot be in the past.",
        }),
      instructions: z.string().max(600, "Please keep instructions under 600 characters."),
      fullName: z.string().min(2, "Please enter your full name."),
      phone: z
        .string()
        .min(7, "Please enter a phone number we can reach you at.")
        .regex(/^[+()\-\s\d.]{7,25}$/, "Please enter a valid phone number."),
      email: z
        .string()
        .refine((value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
          message: "Please enter a valid email address.",
        }),
      notes: z.string().max(1000, "Please keep notes under 1000 characters."),
    });
}

export default function AppointmentForm() {
  const [today, setToday] = useState("");
  useEffect(() => {
    const frame = requestAnimationFrame(() => setToday(salonToday()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const schema = useMemo(() => buildSchema(today || "0000-00-00"), [today]);

  const [step, setStep] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [stepError, setStepError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      preferredDate: "",
      preferredTime: "",
      alternateDate: "",
      instructions: "",
      fullName: "",
      phone: "",
      email: "",
      notes: "",
    },
    mode: "onBlur",
  });

  // Support deep links like /appointment?service=bridal-package and
  // /appointment?category=facials without making the page dynamic.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const serviceId = params.get("service");
      const categoryId = params.get("category");
      if (serviceId) {
        const item = findItem(serviceId);
        if (item) setSelectedIds([item.id]);
      } else if (categoryId) {
        setCategoryFilter(categoryId);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const selectedItems = selectedIds
    .map((id) => findItem(id))
    .filter((item): item is ServiceItem => Boolean(item));

  const estimate = estimateSummary({ services: selectedItems });

  const draft = {
    services: selectedItems,
    preferredDate: getValues("preferredDate"),
    preferredTime: getValues("preferredTime"),
    alternateDate: getValues("alternateDate") || undefined,
    instructions: getValues("instructions") || undefined,
    fullName: getValues("fullName"),
    phone: getValues("phone"),
    email: getValues("email") || undefined,
    notes: getValues("notes") || undefined,
  };

  const requestMessage = buildRequestMessage(draft);
  const smsHref = smsLinkFor(draft);
  const mailHref = emailLinkFor(draft);

  const visibleCategories = useMemo(
    () =>
      categoryFilter === "all"
        ? serviceCategories
        : serviceCategories.filter(
            (category) => category.id === categoryFilter,
          ),
    [categoryFilter],
  );

  const toggleService = (id: string) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id],
    );
  };

  const goNext = async () => {
    setStepError(null);
    if (step === 1 && selectedItems.length === 0) {
      setStepError("Please select at least one service to continue.");
      return;
    }
    const fields = stepFields[step];
    if (fields.length > 0) {
      const valid = await trigger(fields);
      if (!valid) return;
    }
    setStep((current) => Math.min(4, current + 1));
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(requestMessage);
      setCopied(true);
    } catch {
      // Clipboard unavailable: fall back to selecting the fallback textarea.
      const fallback = document.getElementById(
        "request-copy-fallback",
      ) as HTMLTextAreaElement | null;
      fallback?.select();
      setCopied(Boolean(fallback));
    }
    window.setTimeout(() => setCopied(false), 4000);
  };

  const estimateText =
    estimate.total === null
      ? "Contact for pricing"
      : `$${estimate.total}${estimate.hasStartingFrom ? " and up" : ""}`;

  return (
    <div className="flex flex-col gap-8">
      {/* Step indicator */}
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Appointment request steps">
        {steps.map((entry) => {
          const state =
            entry.id === step ? "current" : entry.id < step ? "done" : "upcoming";
          return (
            <li key={entry.id}>
              <div
                aria-current={state === "current" ? "step" : undefined}
                className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-medium tracking-wide ${
                  state === "current"
                    ? "border-primary bg-primary text-white"
                    : state === "done"
                      ? "border-gold bg-softpink/60 text-burgundy"
                      : "border-gold/50 bg-white text-muted"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-[10px]"
                >
                  {state === "done" ? <Check size={11} /> : entry.id}
                </span>
                {entry.label}
              </div>
            </li>
          );
        })}
      </ol>

      {stepError ? (
        <p role="alert" className="rounded-xl border border-primary/40 bg-softpink/60 px-4 py-3 text-sm text-burgundy">
          {stepError}
        </p>
      ) : null}

      {/* Step 1 — services */}
      {step === 1 ? (
        <section aria-labelledby="step-services" className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-6">
            <h2 id="step-services" className="font-display text-2xl text-ink">
              Select Services
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter service categories">
              <button
                type="button"
                aria-pressed={categoryFilter === "all"}
                onClick={() => setCategoryFilter("all")}
                className={`min-h-11 rounded-full border px-4 text-xs font-medium sm:text-sm ${
                  categoryFilter === "all"
                    ? "border-primary bg-primary text-white"
                    : "border-gold/60 bg-white text-burgundy"
                }`}
              >
                All Categories
              </button>
              {serviceCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={categoryFilter === category.id}
                  onClick={() => setCategoryFilter(category.id)}
                  className={`min-h-11 rounded-full border px-4 text-xs font-medium sm:text-sm ${
                    categoryFilter === category.id
                      ? "border-primary bg-primary text-white"
                      : "border-gold/60 bg-white text-burgundy"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {visibleCategories.map((category) => (
              <fieldset
                key={category.id}
                className="rounded-3xl border border-gold/45 bg-white p-5 shadow-cardpink"
              >
                <legend className="px-2 font-display text-lg text-ink">
                  {category.name}
                </legend>
                <ul className="mt-2 flex flex-col">
                  {category.items.map((item) => {
                    const checked = selectedIds.includes(item.id);
                    return (
                      <li
                        key={item.id}
                        className="price-row-dashed flex items-center justify-between gap-4 py-2.5"
                      >
                        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(item.id)}
                            className="h-4 w-4 accent-[#D41467]"
                          />
                          <span>
                            {item.name}
                            {item.minPrice === null ? (
                              <span className="block text-xs italic text-muted">
                                Contact for pricing
                              </span>
                            ) : item.startingFrom ? (
                              <span className="block text-xs text-muted">
                                Starts at ${item.minPrice} — final price may vary
                              </span>
                            ) : null}
                          </span>
                        </label>
                        <span className="shrink-0 font-display text-sm text-burgundy">
                          {item.minPrice === null
                            ? "Quote"
                            : `$${item.minPrice}${item.startingFrom ? "+" : ""}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
            ))}
          </div>

          <aside
            aria-label="Selected services summary"
            className="h-fit rounded-3xl border border-champagne bg-softpink/40 p-5 lg:sticky lg:top-36"
          >
            <h3 className="font-display text-lg text-ink">Your Selection</h3>
            {selectedItems.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                No services selected yet. Choose one or more services to see an
                estimated price.
              </p>
            ) : (
              <ul className="mt-3 flex flex-col gap-2">
                {selectedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 text-sm text-burgundy"
                  >
                    <span>{item.name}</span>
                    <span className="flex items-center gap-2">
                      <span>
                        {item.minPrice === null ? "Quote" : `$${item.minPrice}${item.startingFrom ? "+" : ""}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleService(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-white"
                      >
                        <Trash2 aria-hidden="true" size={14} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 border-t border-gold/40 pt-3 text-sm font-medium text-burgundy">
              Estimated total (starting from):{" "}
              {estimate.total === null ? "—" : `$${estimate.total}`}
              {estimate.hasStartingFrom ? " and up" : ""}
            </p>
            {estimate.hasQuoteOnly ? (
              <p className="mt-1 text-xs text-muted">
                Some selected services need a custom quote from Shilpa.
              </p>
            ) : null}
            <p className="mt-2 text-xs text-muted">
              Estimates use brochure starting prices only. They are not a
              guaranteed final price.
            </p>
          </aside>
        </section>
      ) : null}

      {/* Step 2 — appointment preference */}
      {step === 2 ? (
        <section aria-labelledby="step-when" className="flex flex-col gap-5">
          <h2 id="step-when" className="font-display text-2xl text-ink">
            Preferred Appointment
          </h2>
          <div className="grid gap-5 rounded-3xl border border-gold/45 bg-white p-6 shadow-cardpink sm:grid-cols-2">
            <div>
              <label htmlFor="preferredDate" className="text-sm font-medium text-ink">
                Preferred date <span aria-hidden="true">*</span>
              </label>
              <input
                id="preferredDate"
                type="date"
                min={today || undefined}
                {...register("preferredDate")}
                className="mt-1 min-h-12 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 text-sm focus:border-primary focus:outline-none"
              />
              {errors.preferredDate ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.preferredDate.message}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="preferredTime" className="text-sm font-medium text-ink">
                Preferred time <span aria-hidden="true">*</span>
              </label>
              <input
                id="preferredTime"
                type="time"
                {...register("preferredTime")}
                className="mt-1 min-h-12 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 text-sm focus:border-primary focus:outline-none"
              />
              {errors.preferredTime ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.preferredTime.message}
                </p>
              ) : null}
              <p className="mt-1 text-xs text-muted">
                Times are requested in Eastern Time (Charlotte, NC). Shilpa will
                confirm the exact slot.
              </p>
            </div>
            <div>
              <label htmlFor="alternateDate" className="text-sm font-medium text-ink">
                Alternate date (optional)
              </label>
              <input
                id="alternateDate"
                type="date"
                min={today || undefined}
                className="mt-1 min-h-12 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 text-sm focus:border-primary focus:outline-none"
              />
              {errors.alternateDate ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.alternateDate.message}
                </p>
              ) : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="instructions" className="text-sm font-medium text-ink">
                Special instructions (optional)
              </label>
              <textarea
                id="instructions"
                rows={3}
                placeholder="Hair length, occasion, preferred stylist notes…"
                {...register("instructions")}
                className="mt-1 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 py-3 text-sm focus:border-primary focus:outline-none"
              />
              {errors.instructions ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.instructions.message}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* Step 3 — customer details */}
      {step === 3 ? (
        <section aria-labelledby="step-details" className="flex flex-col gap-5">
          <h2 id="step-details" className="font-display text-2xl text-ink">
            Customer Details
          </h2>
          <div className="grid gap-5 rounded-3xl border border-gold/45 bg-white p-6 shadow-cardpink sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="text-sm font-medium text-ink">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                {...register("fullName")}
                className="mt-1 min-h-12 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 text-sm focus:border-primary focus:outline-none"
              />
              {errors.fullName ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.fullName.message}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-ink">
                Phone number <span aria-hidden="true">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="704-555-0100"
                {...register("phone")}
                className="mt-1 min-h-12 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 text-sm focus:border-primary focus:outline-none"
              />
              {errors.phone ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.phone.message}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-ink">
                Email address (optional)
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register("email")}
                className="mt-1 min-h-12 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 text-sm focus:border-primary focus:outline-none"
              />
              {errors.email ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="text-sm font-medium text-ink">
                Additional notes (optional)
              </label>
              <textarea
                id="notes"
                rows={3}
                {...register("notes")}
                className="mt-1 w-full rounded-xl border border-gold/50 bg-blush/60 px-4 py-3 text-sm focus:border-primary focus:outline-none"
              />
              {errors.notes ? (
                <p role="alert" className="mt-1 text-xs text-primary">
                  {errors.notes.message}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* Step 4 — review */}
      {step === 4 ? (
        <section aria-labelledby="step-review" className="flex flex-col gap-6">
          <h2 id="step-review" className="font-display text-2xl text-ink">
            Review Request
          </h2>
          <div className="grid gap-5 rounded-3xl border border-gold/45 bg-white p-6 shadow-cardpink sm:grid-cols-2">
            <div>
              <h3 className="font-display text-lg text-ink">Selected Services</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {selectedItems.map((item) => (
                  <li key={item.id}>
                    {item.name} —{" "}
                    {item.minPrice === null
                      ? "contact for pricing"
                      : `${item.priceLabel}${item.startingFrom ? " (starting price)" : ""}`}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-burgundy">
                Estimated price: {estimateText}
                {estimate.hasQuoteOnly ? " (some services need a quote)" : ""}
              </p>
              <p className="mt-1 text-xs text-muted">
                Estimate only — not a guaranteed final price.
              </p>
              <div className="mt-4">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Edit services
                </Button>
              </div>
            </div>
            <div>
              <h3 className="font-display text-lg text-ink">Appointment</h3>
              <p className="mt-2 text-sm text-muted">
                Preferred: {formatDateLong(getValues("preferredDate"))} at{" "}
                {formatTimeLabel(getValues("preferredTime"))}
                <br />
                {getValues("alternateDate")
                  ? `Alternate: ${formatDateLong(getValues("alternateDate"))}`
                  : null}
              </p>
              <h3 className="mt-4 font-display text-lg text-ink">Your Details</h3>
              <p className="mt-2 text-sm text-muted">
                {getValues("fullName")}
                <br />
                {getValues("phone")}
                {getValues("email") ? (
                  <>
                    <br />
                    {getValues("email")}
                  </>
                ) : null}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Edit appointment
                </Button>
                <Button variant="outline" onClick={() => setStep(3)}>
                  Edit details
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-champagne bg-softpink/40 p-6">
            <h3 className="font-display text-lg text-ink">Send Your Request</h3>
            <p className="mt-1 text-sm text-muted">
              Choose how you would like to send this request to {business.contactPerson}.
              Opening your messaging app does not confirm the appointment.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={smsHref} size="lg">
                <MessageSquare aria-hidden="true" size={18} />
                Send Request via Text Message
              </Button>
              <Button href={mailHref} variant="burgundy" size="lg">
                <Mail aria-hidden="true" size={18} />
                Send Request via Email
              </Button>
              <Button variant="gold" size="lg" onClick={copyRequest}>
                <Copy aria-hidden="true" size={17} />
                {copied ? "Copied!" : "Copy Appointment Request"}
              </Button>
              <Button href={`tel:${business.phoneInternational}`} variant="outline" size="lg">
                <Phone aria-hidden="true" size={17} />
                Call {business.contactPerson}
              </Button>
            </div>
            <label htmlFor="request-copy-fallback" className="mt-5 block text-xs font-medium text-burgundy">
              Request text (select and copy if the buttons above do not open an app)
            </label>
            <textarea
              id="request-copy-fallback"
              readOnly
              rows={8}
              value={requestMessage}
              className="mt-1 w-full rounded-xl border border-gold/50 bg-white/80 p-3 text-xs leading-relaxed text-ink"
            />
          </div>
        </section>
      ) : null}

      <p className="rounded-2xl border border-gold/50 bg-white px-4 py-3 text-sm text-burgundy">
        Your appointment will be confirmed by {business.contactPerson} based on
        availability. {business.appointmentPolicy}.
      </p>

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={() => setStep((current) => Math.max(1, current - 1))}
          className={step === 1 ? "invisible" : ""}
        >
          <ChevronLeft aria-hidden="true" size={16} />
          Back
        </Button>
        {step < 4 ? (
          <Button onClick={goNext} size="lg">
            Continue
            <ChevronRight aria-hidden="true" size={16} />
          </Button>
        ) : (
          <Button href="/services" variant="outline" size="lg">
            <CalendarCheck aria-hidden="true" size={17} />
            Browse Full Price List
          </Button>
        )}
      </div>
    </div>
  );
}
