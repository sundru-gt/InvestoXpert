"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

// Cycles the 4-card editorial grid while keeping left/right Figma arrow controls interactive.
export default function MarketIntelligenceSection({ data }) {
  const [offset, setOffset] = useState(0);
  const count = data.items.length;

  const rotatedItems = data.items.map(
    (_, idx) => data.items[(idx + offset) % count]
  );

  const handlePrev = () => setOffset((prev) => (prev - 1 + count) % count);
  const handleNext = () => setOffset((prev) => (prev + 1) % count);

  return (
    <section id="insights" className="bg-white">
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <SectionHeading
          eyebrow={data.eyebrow}
          title={data.title}
          subtitle={data.subtitle}
        />

        <div className="relative mt-8">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous market insights"
            className="hidden xl:flex absolute -left-14 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-md transition-transform hover:scale-105 cursor-pointer"
          >
            <span aria-hidden="true">←</span>
          </button>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-9">
            {rotatedItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col sm:flex-row items-stretch gap-5 rounded-[6px] border border-border-soft bg-white p-3.5 shadow-[0px_8px_20px_rgba(0,0,0,0.06)]"
              >
                <div className="relative h-44 w-full sm:h-[180px] sm:w-[246px] shrink-0 overflow-hidden rounded-[7px] bg-[#14171c]">
                  <Image
                    src={item.image}
                    alt={item.headline}
                    fill
                    sizes="(max-width: 640px) 100vw, 246px"
                    className="object-cover opacity-55"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-between p-3.5 text-white">
                    <span className="w-fit rounded bg-brand px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide">
                      {item.kicker}
                    </span>
                    <p className="line-clamp-3 text-xs font-semibold leading-snug">
                      {item.headline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 py-1">
                  <div className="flex flex-col gap-2.5">
                    <span className="inline-flex w-fit items-center justify-center rounded-[4px] bg-brand px-4 py-1 text-[10px] font-semibold text-white">
                      {item.badge}
                    </span>
                    <h3 className="text-[15px] font-medium leading-snug text-black">
                      {item.headline}
                    </h3>
                    <p className="text-xs font-light leading-relaxed text-black/75">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-medium">
                    <a
                      href="#contact"
                      className="text-black/50 transition-colors hover:text-brand"
                    >
                      Read more...
                    </a>
                    <span className="font-semibold text-ink-dark">
                      {item.source}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next market insights"
            className="hidden xl:flex absolute -right-14 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-md transition-transform hover:scale-105 cursor-pointer"
          >
            <span aria-hidden="true">→</span>
          </button>

          <div className="mt-5 flex justify-center gap-3 xl:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous market insights"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next market insights"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
