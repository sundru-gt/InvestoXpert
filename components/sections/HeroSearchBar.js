"use client";

import { useState } from "react";
import Image from "next/image";

// Interactive Buy/Rent/AI search widget overlaid on the hero bottom.
export default function HeroSearchBar({ search }) {
  const [activeTab, setActiveTab] = useState(search.tabs[0]);
  const [propertyType, setPropertyType] = useState(search.propertyTypes[0]);
  const [query, setQuery] = useState("");
  const [submittedNote, setSubmittedNote] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    const target = document.getElementById("projects");
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setSubmittedNote(
      trimmed
        ? `Showing ${activeTab} · ${propertyType} matches for "${trimmed}"`
        : `Showing ${activeTab} · ${propertyType} projects below`
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[1120px]"
      aria-label="Property search"
    >
      <div
        role="tablist"
        aria-label="Search mode"
        className="inline-flex overflow-hidden rounded-t-[8px] border border-b-0 border-white/60 backdrop-blur-[10px]"
      >
        {search.tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-6 py-3 text-base sm:px-12 sm:py-4 sm:text-2xl font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand ${
                isActive
                  ? "bg-white/50 text-white"
                  : "bg-white/15 text-white/75 hover:bg-white/25 hover:text-white"
              }`}
            >
              <span>{tab}</span>
              {tab === "AI" && (
                <Image
                  src="/assets/eb80c2f0a4dfb0d3.svg"
                  alt=""
                  width={20}
                  height={24}
                  aria-hidden="true"
                  className="h-5 w-4 rotate-180 -scale-y-100"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-5 rounded-b-[8px] rounded-tr-[8px] border border-white bg-white p-5 shadow-xl sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-9">
        <div className="flex flex-col gap-1 lg:px-6">
          <label
            htmlFor="hero-property-type"
            className="text-sm sm:text-lg lg:text-[22px] font-medium text-ink/70"
          >
            Type
          </label>
          <select
            id="hero-property-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="bg-transparent pr-4 text-lg sm:text-xl lg:text-2xl font-medium text-ink focus:outline-none cursor-pointer"
          >
            {search.propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <span
          aria-hidden="true"
          className="hidden h-10 w-px bg-border lg:block"
        />

        <div className="flex flex-1 flex-col gap-1 lg:px-8">
          <label
            htmlFor="hero-search-query"
            className="text-sm sm:text-lg lg:text-[22px] font-medium text-ink/70"
          >
            Where
          </label>
          <div className="flex items-center gap-3">
            <Image
              src="/assets/c6349623957cc1a8.svg"
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              className="h-6 w-6 shrink-0"
            />
            <input
              id="hero-search-query"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={search.placeholder}
              className="w-full bg-transparent text-xs sm:text-sm text-ink placeholder:text-black/50 focus:outline-none"
            />
            <Image
              src="/assets/9613f5b93ad4cc69.svg"
              alt=""
              width={18}
              height={21}
              aria-hidden="true"
              className="hidden h-5 w-4 shrink-0 rotate-180 -scale-y-100 sm:block"
            />
          </div>
        </div>

        <span
          aria-hidden="true"
          className="hidden h-10 w-px bg-border lg:block"
        />

        <button
          type="submit"
          className="inline-flex h-14 lg:h-[76px] shrink-0 items-center justify-center rounded-[8px] bg-brand px-8 lg:px-[42px] text-base lg:text-xl font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
        >
          {search.ctaLabel}
        </button>
      </div>

      {submittedNote && (
        <p
          role="status"
          className="mt-2 text-xs font-medium text-white/90"
        >
          {submittedNote}
        </p>
      )}
    </form>
  );
}
