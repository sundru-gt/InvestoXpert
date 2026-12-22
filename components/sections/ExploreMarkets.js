import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/ArrowRight";

export default function ExploreMarkets({ data }) {
  return (
    <section id="markets" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={data.eyebrow}
            title={data.title}
            className="max-w-lg"
          />
          <p className="max-w-[439px] text-sm md:text-base font-light leading-relaxed text-[#8d8d8d]">
            {data.subtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 lg:gap-[10px]">
          {data.cities.map((city) => (
            <article
              key={city.name}
              className="flex flex-col overflow-hidden rounded-[4px] bg-white shadow-[0px_6px_16px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative h-[124px] w-full overflow-hidden">
                <Image
                  src={city.image}
                  alt={`${city.name} real estate market`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 216px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="text-base font-medium text-black">
                  {city.name}
                </h3>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-light text-[#8d8d8d]">Avg Price</span>
                  <span className="font-medium text-[#474248]">
                    <span className="font-[family-name:var(--font-inter)] font-light">
                      ₹{" "}
                    </span>
                    {city.avgPrice}{" "}
                    <span className="text-[#abaaaa]">sq. ft.</span>
                  </span>
                </div>
                <a
                  href={`#projects`}
                  className="mt-1 inline-flex items-center justify-between rounded-[4px] border border-border px-3 py-1.5 text-xs font-medium text-[#717171] transition-colors hover:border-brand hover:text-brand"
                >
                  <span>Explore {city.name}</span>
                  <ArrowRight className="h-2.5 w-2.5 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
