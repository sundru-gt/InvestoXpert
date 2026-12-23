import Image from "next/image";

export default function InvestmentJourney({ data }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[50px]">
        {/* Top dark banner */}
        <div className="grid grid-cols-1 overflow-hidden bg-dark-deep text-white xl:grid-cols-[540px_1fr]">
          <div className="flex flex-col justify-center gap-4 px-6 py-10 sm:px-12 lg:py-14">
            <p className="w-fit border-b border-brand pb-1 text-sm sm:text-base font-medium uppercase tracking-tight text-brand">
              {data.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-[40px] font-medium leading-tight">
              {data.title}
            </h2>
            <p className="max-w-md text-sm font-light leading-relaxed text-white/85">
              {data.description}
            </p>
          </div>

          <div className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-[353px]">
            <Image
              src={data.bannerImage}
              alt="Homebuyers reviewing property model with an InvestoXpert advisor"
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Commitment intro */}
        <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 text-center">
          <h3 className="text-base font-light tracking-tight text-dark-deep">
            {data.commitmentTitle}
          </h3>
          <span aria-hidden="true" className="h-px w-64 bg-brand" />
          <p className="text-xs font-normal leading-relaxed text-dark-deep/85">
            {data.commitmentSubtitle}
          </p>
        </div>

        {/* Alternating 6-step timeline */}
        <div className="relative mt-10 flex flex-col gap-8 lg:gap-10">
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-black/20"
          />

          {data.steps.map((step, index) => {
            const isOdd = index % 2 === 0;
            const imageBlock = (
              <div className="relative h-[200px] sm:h-[222px] w-full overflow-hidden rounded-[8px] bg-surface-soft">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
            );

            const contentBlock = (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="text-3xl sm:text-[35px] font-normal leading-none text-black">
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="text-lg sm:text-[21px] font-normal text-black">
                      {step.title}
                    </h4>
                    <span aria-hidden="true" className="h-px w-6 bg-ink-dark" />
                    <p className="text-xs font-medium text-black">
                      {step.subtitle}
                    </p>
                    <p className="max-w-[285px] text-[11px] leading-relaxed text-black/75">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="flex h-20 w-20 sm:h-[112px] sm:w-[112px] shrink-0 items-center justify-center rounded-full bg-brand/20">
                  <Image
                    src={step.icon}
                    alt=""
                    width={52}
                    height={52}
                    aria-hidden="true"
                    className="h-10 w-10 sm:h-13 sm:w-13 object-contain"
                  />
                </div>
              </div>
            );

            return (
              <div
                key={step.number}
                className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-16"
              >
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black"
                />
                {isOdd ? (
                  <>
                    <div className="order-2 lg:order-1">{imageBlock}</div>
                    <div className="order-1 lg:order-2">{contentBlock}</div>
                  </>
                ) : (
                  <>
                    <div>{contentBlock}</div>
                    <div>{imageBlock}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
