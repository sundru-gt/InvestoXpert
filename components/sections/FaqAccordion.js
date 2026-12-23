"use client";

import { useState } from "react";

// Accessible accordion for FAQ items; first item collapsed by default to match Figma.
export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="flex flex-col divide-y divide-border">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-3">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left text-sm sm:text-base font-light text-black transition-colors hover:text-brand cursor-pointer"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-lg font-normal text-brand"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="mt-2 pr-6 text-xs sm:text-sm font-light leading-relaxed text-ink-muted">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
