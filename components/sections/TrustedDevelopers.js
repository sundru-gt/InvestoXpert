import Image from "next/image";

export default function TrustedDevelopers({ data }) {
  return (
    <section
      aria-label="Our Trusted Developers"
      className="bg-surface-soft border-b border-border-soft"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-6 px-5 py-7 sm:px-8 lg:gap-7 xl:flex-nowrap xl:justify-between xl:px-[140px] lg:py-9">
        <p className="w-24 shrink-0 font-[family-name:var(--font-manrope)] text-xs font-semibold uppercase leading-[18px] text-[#1a1a18]">
          {data.label}
        </p>

        <span
          aria-hidden="true"
          className="hidden h-10 w-px bg-border sm:block"
        />

        {/* Wordmark for Oberoi Realty kept clean in HTML since Figma exports its glyph as 16 vector fragments */}
        <span className="text-sm font-semibold tracking-wider text-[#1a1a18] uppercase whitespace-nowrap">
          Oberoi Realty
        </span>

        {data.logos.map((logo) => (
          <div key={logo.name} className="flex items-center justify-center shrink-0">
            <Image
              src={logo.src}
              alt={`${logo.name} logo`}
              width={logo.width}
              height={logo.height}
              className="h-6 w-auto object-contain"
            />
          </div>
        ))}

        <span className="inline-flex h-10 items-center justify-center rounded-[7px] border border-black px-4 text-xs font-normal text-black whitespace-nowrap">
          {data.moreBadge}
        </span>
      </div>
    </section>
  );
}
