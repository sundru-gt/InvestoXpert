"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "@/components/ui/ArrowRight";

export default function EventsSection({ data }) {
  const [startIndex, setStartIndex] = useState(0);
  const count = data.items.length;
  const ordered = data.items.map((_, idx) => data.items[(idx + startIndex) % count]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-4 xl:max-w-[254px] shrink-0">
            <p className="text-sm font-semibold uppercase text-brand">
              {data.eyebrow}
            </p>
            <h2 className="text-xl font-semibold text-black">{data.title}</h2>
            <p className="text-xs font-light leading-relaxed text-black/80">
              {data.description}
            </p>
            <a
              href="#contact"
              className="inline-flex w-fit items-center gap-4 rounded-[5px] bg-brand px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
            >
              <span>{data.ctaLabel}</span>
              <ArrowRight className="h-2.5 w-3" />
            </a>
          </div>

          <div className="flex flex-1 min-w-0 items-center gap-3">
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-2">
              {ordered.map((eventItem, idx) => (
                <article
                  key={`${eventItem.title}-${idx}`}
                  className="relative h-[194px] overflow-hidden rounded-[7px]"
                >
                  <Image
                    src={eventItem.image}
                    alt={eventItem.title}
                    fill
                    sizes="(max-width: 768px) 45vw, 316px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black"
                  />
                  <div className="absolute inset-x-3 bottom-3 text-white">
                    <h3 className="text-[10px] font-bold uppercase leading-tight">
                      {eventItem.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] font-light text-white/85">
                      {eventItem.city}
                    </p>
                    <p className="mt-1 text-[10px] font-normal text-white/95">
                      {eventItem.attendees}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev + 1) % count)}
              aria-label="Next event"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
