import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AwardsSection({ data }) {
  return (
    <section className="bg-surface-cool border-t border-surface-cool">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <SectionHeading
          eyebrow={data.eyebrow}
          title={data.title}
          subtitle={data.subtitle}
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-9">
          {data.items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col sm:flex-row items-stretch gap-5 rounded-[6px] border border-border-soft bg-white p-3.5 shadow-[0px_8px_20px_rgba(0,0,0,0.06)]"
            >
              <div className="relative h-44 w-full sm:h-[180px] sm:w-[246px] shrink-0 overflow-hidden rounded-[7px] bg-ink-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 246px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 py-1">
                <div className="flex flex-col gap-2.5">
                  <span className="inline-flex w-fit items-center justify-center rounded-[4px] bg-brand px-4 py-1 text-[10px] font-semibold text-white">
                    {item.badge}
                  </span>
                  <h3 className="text-[15px] font-medium leading-snug text-black">
                    {item.title}
                  </h3>
                  <p className="text-xs font-light text-black/75">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-medium">
                  <a
                    href="#contact"
                    className="text-black/50 transition-colors hover:text-brand"
                  >
                    Read more...
                  </a>
                  <span className="text-ink-dark">{item.source}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-8 flex w-full items-center justify-center rounded-[5px] bg-brand py-2.5 text-xs font-medium text-white transition-colors hover:bg-brand-hover"
        >
          {data.ctaLabel}
        </a>
      </div>
    </section>
  );
}
