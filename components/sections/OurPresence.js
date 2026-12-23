import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

export default function OurPresence({ data }) {
  return (
    <section id="presence" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 xl:px-[160px] lg:py-[100px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading
            eyebrow={data.eyebrow}
            title={data.title}
            className="lg:max-w-[425px]"
          />
          <p className="max-w-[645px] text-xs sm:text-sm font-light leading-relaxed text-black/55">
            {data.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 lg:gap-x-3 lg:gap-y-7">
          {data.offices.map((office) => (
            <article
              key={office.city}
              className="flex flex-col overflow-hidden rounded-[12px] bg-white shadow-[0px_8px_22px_rgba(0,0,0,0.08)]"
            >
              <div className="relative h-[160px] w-full">
                <Image
                  src={office.image}
                  alt={`${office.city} office`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 272px"
                  className="object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-[6px] bg-brand px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[11px] font-bold text-white">
                  {office.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[17px] font-medium text-ink-body">
                    {office.city}
                  </h3>
                  <p className="text-[11px] leading-snug text-black/60">
                    {office.address}
                  </p>
                  <p className="text-[11px] text-black/60">{office.hours}</p>
                  <p className="text-[11px] text-black/60">{office.phone}</p>
                  <p className="text-[11px] text-black/60">{office.email}</p>
                </div>

                <div className="mt-1 grid grid-cols-2 gap-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      office.address
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center justify-center rounded-[3px] border border-border-muted px-2 text-[10px] font-medium text-black transition-colors hover:border-brand hover:text-brand"
                  >
                    View On Maps
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-8 items-center justify-center rounded-[3px] bg-brand px-2 text-[10px] font-medium text-white transition-colors hover:bg-brand-hover"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 rounded-[10px] bg-gradient-to-r from-maroon-start to-maroon-end px-6 py-8 text-white sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {data.stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <Image
                src={stat.icon}
                alt=""
                width={42}
                height={42}
                aria-hidden="true"
                className="h-10 w-10 shrink-0 object-contain"
              />
              <div>
                {stat.value && (
                  <p className="text-2xl lg:text-[29px] font-medium leading-tight">
                    {stat.value}
                  </p>
                )}
                <p className="text-sm lg:text-base font-medium leading-snug">
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p className="text-[11px] font-light text-white/75">
                    {stat.sublabel}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
