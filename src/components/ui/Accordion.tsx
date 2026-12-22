"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/types";

export default function FaqAccordion({
  entries,
}: {
  entries: readonly FaqEntry[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4">
      {entries.map((entry, index) => {
        const open = openIndex === index;
        return (
          <div
            key={entry.question}
            className="overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-cardpink"
          >
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                id={`faq-button-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base text-ink"
              >
                <span>{entry.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className={`shrink-0 text-primary transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              hidden={!open}
              className="px-5 pb-5 text-sm leading-relaxed text-muted"
            >
              {entry.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
