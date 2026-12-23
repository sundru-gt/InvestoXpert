import Image from "next/image";
import { ArrowRight } from "@/components/ui/ArrowRight";
import FaqAccordion from "./FaqAccordion";

export default function FaqSection({ data }) {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 xl:px-[120px] lg:py-[50px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-brand" />
              <p className="text-sm font-semibold uppercase text-brand">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold capitalize leading-tight text-black">
              {data.titleStart}{" "}
              <span className="text-brand-crimson">{data.titleAccent}</span>
            </h2>

            <p className="max-w-[656px] text-sm sm:text-base font-light leading-relaxed text-black/80">
              {data.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-[4px] bg-brand px-6 py-4 text-xs font-medium uppercase text-white transition-colors hover:bg-brand-hover"
              >
                <Image
                  src="/assets/6df2e87672973239.svg"
                  alt=""
                  width={13}
                  height={13}
                  aria-hidden="true"
                />
                <span>{data.primaryCta}</span>
                <ArrowRight className="h-2.5 w-3" />
              </a>

              <a
                href="tel:+919880083870"
                className="inline-flex items-center gap-3 rounded-[4px] bg-black/50 px-6 py-4 text-xs font-medium uppercase text-white transition-colors hover:bg-black/70"
              >
                <Image
                  src="/assets/71bf6966ea46b548.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
                <span>{data.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="relative h-[280px] sm:h-[360px] lg:h-[391px] w-full overflow-hidden rounded-[8px]">
            <Image
              src={data.image}
              alt="InvestoXpert advisors discussing property options with clients"
              fill
              sizes="(max-width: 1024px) 100vw, 568px"
              className="object-cover"
            />
          </div>
        </div>

        <div
          id="contact"
          className="mt-10 grid grid-cols-1 items-center gap-8 rounded-[4px] bg-surface-faq p-6 sm:p-8 lg:grid-cols-[400px_1fr] lg:gap-12"
        >
          <div className="flex items-center gap-5 lg:border-r lg:border-border lg:pr-8">
            <Image
              src="/assets/0de8b3d88415cf07.svg"
              alt=""
              width={96}
              height={96}
              aria-hidden="true"
              className="h-20 w-20 sm:h-24 sm:w-24 shrink-0"
            />
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-medium text-black">
                {data.cardTitle}
              </h3>
              <p className="text-xs font-light leading-relaxed text-black/80">
                {data.cardSubtitle}
              </p>
              <a
                href="#faq"
                className="inline-flex items-center gap-3 text-xs font-medium text-brand hover:underline"
              >
                <span>{data.viewAllLabel}</span>
                <ArrowRight className="h-2.5 w-3" />
              </a>
            </div>
          </div>

          <FaqAccordion items={data.items} />
        </div>
      </div>
    </section>
  );
}
