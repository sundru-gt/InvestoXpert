import Image from "next/image";
import HeroSearchBar from "./HeroSearchBar";

export default function HeroSection({ data }) {
  return (
    <section
      id="top"
      className="relative min-h-[760px] lg:min-h-[1024px] overflow-hidden bg-black text-white"
    >
      <Image
        src={data.backgroundImage}
        alt="Happy family seated together in a bright living room"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center -scale-x-100"
      />

      {/* Match Figma's left-heavy dark vignette so white headline stays high contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/15"
      />

      <div className="relative z-10 mx-auto flex min-h-[760px] lg:min-h-[860px] xl:min-h-[1024px] max-w-[1440px] flex-col justify-end px-5 pt-28 pb-12 sm:px-8 lg:px-12 xl:px-[160px] lg:pt-[180px] lg:pb-[106px]">
        <div className="max-w-[560px] flex flex-col gap-4 lg:gap-5">
          <p className="text-base sm:text-xl lg:text-[29px] font-medium uppercase tracking-tight leading-snug">
            {data.eyebrow}
          </p>

          <h1 className="font-bold tracking-tight">
            <span className="block text-5xl sm:text-7xl lg:text-[100px] leading-[0.88]">
              {data.titleTop}
            </span>
            <span className="mt-2 block text-2xl sm:text-[32px] leading-tight">
              <span className="text-brand">{data.titleAccent} </span>
              {data.titleRest}
            </span>
          </h1>

          <p className="max-w-[480px] text-sm sm:text-base lg:text-[20px] font-normal leading-relaxed text-white/95">
            {data.description}
          </p>
        </div>

        <div className="mt-10 lg:mt-16">
          <HeroSearchBar search={data.search} />
        </div>
      </div>
    </section>
  );
}
