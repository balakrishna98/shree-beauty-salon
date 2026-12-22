import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const alignment =
    align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const titleColor = tone === "dark" ? "text-ivory" : "text-ink";
  const subColor = tone === "dark" ? "text-softpink/80" : "text-muted";
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`font-display text-3xl leading-tight sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      <GoldDivider tone={tone} />
      {subtitle ? (
        <p className={`text-base leading-relaxed ${subColor}`}>{subtitle}</p>
      ) : null}
    </div>
  );
}

export function GoldDivider({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center gap-2 ${
        tone === "dark" ? "text-champagne" : "text-gold"
      }`}
    >
      <span className="h-px w-10 bg-current opacity-70" />
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path
          d="M9 2c2.2 2.4 3.4 4.4 3.4 7S11.2 13.6 9 16C6.8 13.6 5.6 11.6 5.6 9S6.8 4.4 9 2z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="9" cy="9" r="1.2" fill="currentColor" />
      </svg>
      <span className="h-px w-10 bg-current opacity-70" />
    </span>
  );
}
