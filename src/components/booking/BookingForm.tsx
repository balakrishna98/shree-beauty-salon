"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { contactLinks } from "@/data/business";
import { serviceCategories } from "@/data/services";

/* ─── Salon configuration ─────────────────────────────────────── */

/** 0 = Sunday … 6 = Saturday. Salon works Tue–Sat. */
const WORKING_DAYS = new Set([2, 3, 4, 5, 6]); // Tue, Wed, Thu, Fri, Sat

/** Business hours in Eastern Time (24-h). */
const OPEN_HOUR  = 9;   // 9 AM
const CLOSE_HOUR = 18;  // 6 PM (last slot starts at 5:30)

/* ─── Helpers ──────────────────────────────────────────────────── */

/** Today's date string in America/New_York timezone (YYYY-MM-DD). */
function etToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** Current hour:minute in Eastern Time as { h, m }. */
function etNow(): { h: number; m: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  return {
    h: Number(parts.find((p) => p.type === "hour")?.value ?? 0),
    m: Number(parts.find((p) => p.type === "minute")?.value ?? 0),
  };
}

/** Returns all 30-min slots between OPEN_HOUR and CLOSE_HOUR as "HH:MM". */
function allSlots(): string[] {
  const slots: string[] = [];
  for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
}

/** Format "HH:MM" → "9:00 AM" */
function fmt(slot: string): string {
  const [hh, mm] = slot.split(":").map(Number);
  const p = hh >= 12 ? "PM" : "AM";
  const h = hh % 12 === 0 ? 12 : hh % 12;
  return `${h}:${String(mm).padStart(2, "0")} ${p}`;
}

/** Format selected date for display: "Monday, July 7, 2025" */
function fmtDate(iso: string): string {
  if (!iso) return "";
  const [y, mo, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(y, mo - 1, d)));
}

/** Returns days in month. */
function daysInMonth(y: number, m: number): number {
  return new Date(y, m, 0).getDate();
}

/** Day-of-week index (0=Sun) of the 1st of the month. */
function firstDayOfMonth(y: number, m: number): number {
  return new Date(y, m - 1, 1).getDay();
}

/** Is iso date in the past relative to ET today? */
function isPast(iso: string, today: string): boolean {
  return iso < today;
}

/** Is the day a working day? */
function isWorkingDay(iso: string): boolean {
  const [y, mo, d] = iso.split("-").map(Number);
  const dow = new Date(y, mo - 1, d).getDay();
  return WORKING_DAYS.has(dow);
}

/** Build the SMS body. */
function buildSms(
  name: string,
  phone: string,
  date: string,
  slot: string,
  service: string,
): string {
  return [
    "Hello Shilpa,",
    "",
    "I would like to request an appointment at Shree Beauty Salon.",
    "",
    `Name: ${name}`,
    `Mobile: ${phone}`,
    `Date: ${fmtDate(date)}`,
    `Time: ${fmt(slot)} (Eastern Time)`,
    service ? `Service: ${service}` : "",
    "",
    "Please confirm the availability. Thank you.",
  ]
    .filter((l) => l !== undefined && !(l === "" && false))
    .join("\n");
}

/* ─── Calendar component ───────────────────────────────────────── */

function Calendar({
  today,
  selected,
  onChange,
}: {
  today: string;
  selected: string;
  onChange: (iso: string) => void;
}) {
  const initY  = selected ? Number(selected.slice(0, 4)) : Number(today.slice(0, 4));
  const initMo = selected ? Number(selected.slice(5, 7)) : Number(today.slice(5, 7));

  const [viewYear, setViewYear]   = useState(initY);
  const [viewMonth, setViewMonth] = useState(initMo); // 1-based

  const days   = daysInMonth(viewYear, viewMonth);
  const offset = firstDayOfMonth(viewYear, viewMonth); // 0=Sun
  const totalCells = Math.ceil((days + offset) / 7) * 7;

  const prevMonth = () => {
    if (viewMonth === 1) { setViewYear(viewYear - 1); setViewMonth(12); }
    else setViewMonth(viewMonth - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 12) { setViewYear(viewYear + 1); setViewMonth(1); }
    else setViewMonth(viewMonth + 1);
  };

  const monthLabel = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(viewYear, viewMonth - 1, 1));

  // Don't allow navigating to months before today's month
  const isCurrentMonth =
    viewYear === Number(today.slice(0, 4)) &&
    viewMonth === Number(today.slice(5, 7));

  return (
    <div className="w-full select-none">
      {/* Month nav */}
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={prevMonth}
          disabled={isCurrentMonth}
          aria-label="Previous month"
          className="flex h-9 w-9 items-center justify-center rounded-full text-primary transition hover:bg-softpink/60 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-display text-base font-semibold text-ink">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="flex h-9 w-9 items-center justify-center rounded-full text-primary transition hover:bg-softpink/60"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="mb-1 grid grid-cols-7 text-center">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
            {d}
          </div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {Array.from({ length: totalCells }, (_, i) => {
          const dayNum = i - offset + 1;
          if (dayNum < 1 || dayNum > days) {
            return <div key={i} />;
          }
          const iso = `${viewYear}-${String(viewMonth).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
          const past    = isPast(iso, today);
          const noWork  = !isWorkingDay(iso);
          const disabled = past || noWork;
          const isToday  = iso === today;
          const isSel    = iso === selected;

          return (
            <button
              key={iso}
              type="button"
              disabled={disabled}
              onClick={() => onChange(iso)}
              aria-label={fmtDate(iso)}
              aria-pressed={isSel}
              className={[
                "mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition",
                disabled
                  ? "cursor-not-allowed text-muted/40"
                  : "hover:bg-softpink/70 hover:text-primary",
                isSel
                  ? "!bg-primary !text-white shadow-sm"
                  : isToday && !disabled
                  ? "ring-2 ring-primary/60 text-primary"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {dayNum}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Time slots component ─────────────────────────────────────── */

function TimeSlots({
  today,
  nowH,
  nowM,
  selected,
  selectedDate,
  onChange,
}: {
  today: string;
  nowH: number;
  nowM: number;
  selected: string;
  selectedDate: string;
  onChange: (slot: string) => void;
}) {
  const slots = useMemo(() => allSlots(), []);

  const isSlotDisabled = (slot: string) => {
    if (selectedDate > today) return false; // future date — all slots open
    if (selectedDate < today) return true;  // past date — all disabled
    // Today: disable slots at or before current ET time
    const [sh, sm] = slot.split(":").map(Number);
    return sh < nowH || (sh === nowH && sm <= nowM);
  };

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
      {slots.map((slot) => {
        const disabled = isSlotDisabled(slot);
        const isSel    = slot === selected;
        return (
          <button
            key={slot}
            type="button"
            disabled={disabled}
            onClick={() => onChange(slot)}
            aria-pressed={isSel}
            className={[
              "rounded-xl px-2 py-2.5 text-xs font-medium transition",
              disabled
                ? "cursor-not-allowed bg-gray-100 text-muted/40"
                : isSel
                ? "bg-primary text-white shadow-sm"
                : "border border-gold/50 bg-white text-ink hover:border-primary/60 hover:bg-softpink/50 hover:text-primary",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {fmt(slot)}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Main form ────────────────────────────────────────────────── */

export default function BookingForm() {
  // Lazy-initialised on client only — avoids prerender blocking
  const [today] = useState<string>(() => etToday());
  const [now]   = useState<{ h: number; m: number }>(() => etNow());

  const [date,    setDate]    = useState("");
  const [slot,    setSlot]    = useState("");
  const [name,    setName]    = useState("");
  const [phone,   setPhone]   = useState("");
  const [service, setService] = useState("");
  const [error,   setError]   = useState("");

  const serviceOptions = serviceCategories.map((c) => c.name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!date)  return setError("Please select a date.");
    if (!slot)  return setError("Please select a time slot.");
    if (!name.trim())  return setError("Please enter your full name.");
    if (!phone.trim()) return setError("Please enter your mobile number.");

    const body = buildSms(name.trim(), phone.trim(), date, slot, service);
    window.location.href = contactLinks.smsWithBody(body);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto flex max-w-lg flex-col gap-6 pb-28"
    >
      {/* Calendar */}
      <div className="rounded-2xl border border-gold/40 bg-white p-4 shadow-cardpink sm:p-5">
        <Calendar today={today} selected={date} onChange={(d) => { setDate(d); setSlot(""); }} />
      </div>

      {/* Time slots */}
      {date ? (
        <div className="rounded-2xl border border-gold/40 bg-white p-4 shadow-cardpink sm:p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Available Times · Eastern Time
          </p>
          <TimeSlots
            today={today}
            nowH={now.h}
            nowM={now.m}
            selected={slot}
            selectedDate={date}
            onChange={setSlot}
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gold/40 bg-white/60 p-4 text-center text-sm text-muted">
          Select a date to see available time slots.
        </div>
      )}

      {/* Customer info */}
      <div className="flex flex-col gap-4 rounded-2xl border border-gold/40 bg-white p-4 shadow-cardpink sm:p-5">
        <div>
          <label htmlFor="bk-name" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Full Name <span className="text-primary">*</span>
          </label>
          <input
            id="bk-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        </div>
        <div>
          <label htmlFor="bk-phone" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Mobile Number <span className="text-primary">*</span>
          </label>
          <input
            id="bk-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your mobile number"
            className="mt-1.5 w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          />
        </div>
        <div>
          <label htmlFor="bk-service" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Service <span className="text-muted/60 normal-case font-normal">(optional)</span>
          </label>
          <select
            id="bk-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-gold/50 bg-ivory px-4 py-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
          >
            <option value="">Select a service…</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Error */}
      {error && (
        <p role="alert" className="rounded-xl bg-softpink/60 px-4 py-3 text-sm font-medium text-primary">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-2xl bg-primary py-4 text-base font-semibold text-white shadow-softpink transition hover:bg-primary/90 active:scale-[0.98]"
      >
        Request Appointment
      </button>

      {/* Confirmation note */}
      <p className="rounded-2xl border border-gold/30 bg-white px-5 py-4 text-center text-sm text-muted">
        Our team will review and respond to your appointment request within{" "}
        <span className="font-semibold text-ink">30 minutes</span>.
      </p>
    </form>
  );
}
