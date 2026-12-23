import Image from "next/image";
import { ArrowRight } from "@/components/ui/ArrowRight";

export default function ConnectionBanner({ data }) {
  return (
    <section className="border-y border-border bg-surface-gray">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-8 px-5 pt-14 pb-0 sm:px-8 lg:px-12 xl:grid-cols-[1.2fr_1fr] xl:px-[160px] lg:pt-[80px]">
        <div className="flex flex-col items-start gap-6 pb-8 lg:pb-[90px]">
          <h2 className="text-3xl sm:text-4xl lg:text-[56px] font-medium capitalize leading-[1.3] tracking-tight text-ink-dark">
            {data.title}
          </h2>
          <p className="max-w-[798px] text-base sm:text-xl font-normal leading-relaxed text-ink-dark/90">
            {data.description}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-6 rounded-[8px] bg-brand px-4 py-3.5 text-base sm:text-lg font-medium text-white transition-colors hover:bg-brand-hover"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>

        <div className="relative mx-auto h-[260px] w-full max-w-[571px] sm:h-[340px] lg:h-[382px]">
          <Image
            src={data.image}
            alt="Happy family smiling together"
            fill
            sizes="(max-width: 1024px) 100vw, 571px"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
