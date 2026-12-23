import Image from "next/image";

export default function ConsultationBanner({ data }) {
  return (
    <section className="relative overflow-hidden bg-[#1a130e] text-white">
      {/* Blur the exported composite slightly and darken so real HTML copy stays crisp on all widths */}
      <Image
        src={data.image}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover scale-110 blur-xl brightness-75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/35"
      />

      <div className="relative z-10 mx-auto flex min-h-[340px] lg:min-h-[465px] max-w-[1440px] flex-col justify-center px-5 py-16 sm:px-8 lg:px-16 xl:px-[250px]">
        <p className="text-base sm:text-xl font-medium uppercase tracking-wide text-white/95">
          {data.eyebrow}
        </p>
        <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[48px] font-medium leading-tight">
          {data.title}
        </h2>
        <p className="mt-4 max-w-xl text-xs sm:text-sm font-light leading-relaxed text-white/85">
          {data.description}
        </p>
        <a
          href="#contact"
          className="mt-7 inline-flex w-fit items-center justify-center rounded-[5px] bg-brand px-6 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-brand-hover"
        >
          {data.ctaLabel}
        </a>
      </div>
    </section>
  );
}
