"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "@/components/ui/ArrowRight";

export default function FeaturedProjectsSection({ data }) {
  const [selectedCity, setSelectedCity] = useState(data.cities[0]);
  const [activeFilter, setActiveFilter] = useState(data.filters[0]);

  const visibleProjects = data.projects.filter((project) => {
    if (activeFilter === "Newest") return true;
    return project.category === activeFilter || project.tag === activeFilter;
  });

  const projectsToShow =
    visibleProjects.length > 0 ? visibleProjects : data.projects;

  return (
    <section id="projects" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-brand">{data.eyebrow}</p>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-medium text-ink-strong">
                {data.titlePrefix}{" "}
                <label htmlFor="featured-city-select" className="sr-only">
                  Select city
                </label>
                <select
                  id="featured-city-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent font-medium text-ink-strong focus:outline-none cursor-pointer"
                >
                  {data.cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </h2>
            </div>
            <p className="font-[family-name:var(--font-inter)] text-xs font-medium text-[#a7a7a7]">
              {data.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:gap-4">
            {data.filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`h-8 rounded-[3px] px-3.5 font-[family-name:var(--font-inter)] text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-brand text-white"
                      : "border border-[#ebeded] bg-white text-ink-dark hover:border-brand hover:text-brand"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs font-medium text-brand hover:underline"
            >
              <span>{data.viewAllLabel}</span>
              <ArrowRight className="h-2.5 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {projectsToShow.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-[10px] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.08)]"
            >
              <div className="relative h-[126px] w-full">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 256px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/70 to-transparent"
                />
                <span className="absolute left-3 top-2 rounded-[5px] bg-white px-3 py-1 font-[family-name:var(--font-inter)] text-[10px] font-medium text-[#4d402d]">
                  {project.tag}
                </span>
                <div className="absolute bottom-0 left-3 flex h-[23px] w-[47px] items-center justify-center rounded-t-[3px] bg-white px-1.5">
                  {project.developerLogoMask ? (
                    <div
                      className="h-3 w-8"
                      style={{
                        maskImage: `url(${project.developerLogoMask})`,
                        WebkitMaskImage: `url(${project.developerLogoMask})`,
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                        maskPosition: "center",
                        WebkitMaskPosition: "center",
                      }}
                    >
                      <Image
                        src={project.developerLogo}
                        alt={`${project.developerName} logo`}
                        width={32}
                        height={14}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <Image
                      src={project.developerLogo}
                      alt={`${project.developerName} logo`}
                      width={32}
                      height={14}
                      className="h-3.5 w-auto object-contain"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <h3 className="text-base font-medium text-ink-body">
                  {project.name}
                </h3>
                <p className="text-xs font-medium text-ink-subtle">
                  {project.location}
                </p>

                <div className="mt-1 flex items-baseline gap-1 font-[family-name:var(--font-inter)]">
                  <span className="text-base font-medium text-ink-body">
                    {project.price}
                  </span>
                  <span className="text-xs font-medium text-ink-subtle">
                    {project.priceSuffix}
                  </span>
                </div>

                <p className="font-[family-name:var(--font-inter)] text-[10px] font-medium text-ink-subtle">
                  {project.config}
                </p>

                <div className="mt-1 flex items-center justify-between gap-1.5">
                  <span className="font-[family-name:var(--font-inter)] text-[9.5px] font-medium text-ink-subtle whitespace-nowrap">
                    {project.possession}
                  </span>
                  <span className="rounded-full border border-success bg-[#f3f3df]/60 px-1.5 py-0.5 text-[8px] font-medium text-success whitespace-nowrap">
                    {project.score}
                  </span>
                </div>

                <a
                  href="#contact"
                  className={`mt-2.5 inline-flex h-8 w-full items-center justify-between rounded-[2px] px-3.5 text-[11px] font-medium text-white transition-colors ${
                    project.featured
                      ? "bg-brand hover:bg-brand-hover"
                      : "bg-[#9c9c9c] hover:bg-brand"
                  }`}
                >
                  <span>View Details</span>
                  <ArrowRight className="h-2.5 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
