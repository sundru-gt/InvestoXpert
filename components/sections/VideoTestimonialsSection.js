"use client";

import { useState } from "react";
import Image from "next/image";

export default function VideoTestimonialsSection({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stories = data.stories;
  const activeStory = stories[activeIndex];
  const sideStories = stories.filter((_, idx) => idx !== activeIndex);

  return (
    <section className="bg-dark text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <div className="grid grid-cols-1 items-center gap-8 xl:grid-cols-[240px_1fr_282px] lg:gap-8">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-base font-normal uppercase tracking-tight text-white/90">
                {data.eyebrow}
              </p>
              <h2 className="mt-1 text-3xl font-normal leading-tight tracking-tight">
                {data.title}
              </h2>
            </div>

            <p className="text-sm font-medium leading-relaxed text-white/85">
              {data.description}
            </p>

            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % stories.length)}
              className="inline-flex w-fit items-center gap-3.5 text-left text-base font-medium text-white transition-opacity hover:opacity-85 cursor-pointer"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/15">
                <span aria-hidden="true" className="ml-0.5 text-xs">
                  ▶
                </span>
              </span>
              <span>{data.ctaLabel}</span>
            </button>
          </div>

          <div className="flex flex-col items-center gap-3">
            <article className="w-full overflow-hidden rounded-[8px] border border-white/80">
              <div className="relative h-[230px] sm:h-[260px] w-full">
                <Image
                  src={activeStory.image}
                  alt={activeStory.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 528px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/45"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % stories.length)
                  }
                  aria-label={`Play testimonial from ${activeStory.name}`}
                  className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/25 backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
                >
                  <span aria-hidden="true" className="ml-1 text-lg text-white">
                    ▶
                  </span>
                </button>
              </div>

              <div className="flex flex-col gap-3 px-6 py-4">
                <p className="text-xs font-medium leading-relaxed text-white/95">
                  {activeStory.quote}
                </p>
                <p className="text-xs font-bold text-white">
                  — {activeStory.name},
                  <span className="block font-normal italic text-white/80">
                    {activeStory.location}
                  </span>
                </p>
              </div>
            </article>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
              {stories.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View ${story.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? "w-5 bg-white" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            {sideStories.map((story) => {
              const idx = stories.findIndex((item) => item.id === story.id);
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="flex items-center gap-3.5 overflow-hidden rounded-[4px] border border-[#312b2b] bg-dark-card text-left transition-colors hover:border-brand cursor-pointer"
                >
                  <div className="relative h-24 w-24 shrink-0">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/50"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/50 bg-white/20 text-[10px]"
                    >
                      ▶
                    </span>
                  </div>

                  <div className="pr-3">
                    <p className="text-sm font-bold text-white">{story.name}</p>
                    <p className="text-[11px] text-white/80">
                      InvestoXpert in{" "}
                      <span className="text-brand">{story.city}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
