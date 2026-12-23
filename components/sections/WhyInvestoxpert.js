import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/ArrowRight";

export default function WhyInvestoxpert({ data }) {
  return (
    <section id="why-investoxpert" className="bg-surface-warm">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 py-16 sm:px-8 lg:px-12 xl:flex-row xl:items-start xl:justify-between xl:gap-16 xl:px-[160px] lg:py-[100px]">
        <div className="flex flex-col gap-4 xl:max-w-[260px]">
          <SectionHeading
            eyebrow={data.eyebrow}
            title={data.title}
            subtitle={data.description}
          />
          <a
            href="#values"
            className="inline-flex w-fit items-center gap-3 text-xs font-medium text-black transition-colors hover:text-brand"
          >
            <span>{data.linkLabel}</span>
            <ArrowRight className="h-2.5 w-3" />
          </a>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-[18px]">
          {data.features.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-2.5 rounded-[6px] border border-border-muted bg-white p-5 shadow-[0px_6px_14px_rgba(0,0,0,0.06)]"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full"
                style={{ backgroundColor: item.bgColor }}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="h-6 w-6 object-contain"
                />
              </div>
              <h3 className="mt-1 text-[13px] font-semibold tracking-tight text-ink-dark">
                {item.title}
              </h3>
              <p className="text-xs font-light leading-relaxed text-ink-dark/80">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
