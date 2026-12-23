import Image from "next/image";

export default function WhatWeStandFor({ data }) {
  return (
    <section id="values" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[50px]">
        <div className="relative">
          <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[418px_1fr]">
            <div className="flex flex-col gap-4 pt-2">
              <h2 className="text-3xl sm:text-[42px] font-medium leading-tight tracking-tight text-black">
                {data.title}
              </h2>
              <span aria-hidden="true" className="h-[3px] w-12 bg-black/50" />
              <p className="text-base font-medium leading-relaxed text-black/55">
                {data.subtitle}
              </p>
            </div>

            <div className="relative h-[260px] sm:h-[360px] lg:h-[460px] w-full overflow-hidden rounded-[8px]">
              <Image
                src={data.teamImage}
                alt="InvestoXpert advisory team"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
            </div>
          </div>

          {/* Card bar overlaps bottom of team photo on desktop to match Figma */}
          <div className="relative z-10 mt-6 grid grid-cols-1 divide-y divide-border-muted rounded-[12px] bg-surface-card shadow-[0px_12px_30px_rgba(0,0,0,0.08)] sm:grid-cols-2 sm:divide-y-0 xl:-mt-20 xl:grid-cols-4 xl:divide-x">
            {data.items.map((item) => (
              <article
                key={item.title}
                className="flex flex-col items-center gap-4 px-7 py-8 text-center"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={54}
                  height={54}
                  aria-hidden="true"
                  className="h-13 w-13 object-contain"
                />
                <h3 className="text-base font-medium uppercase tracking-tight text-black">
                  {item.title}
                </h3>
                <p className="text-xs font-light leading-relaxed text-black/80">
                  {item.description}
                </p>
                <span aria-hidden="true" className="mt-auto h-[3px] w-12 bg-black/50" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
