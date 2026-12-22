import Image from "next/image";
import MobileMenu from "./MobileMenu";

export default function Header({ brand, header }) {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12 xl:px-[100px] lg:py-7">
        <a href="#top" aria-label={`${brand.name} Home`} className="shrink-0">
          <Image
            src={brand.logoLight}
            alt={`${brand.name} logo`}
            width={142}
            height={60}
            priority
            className="h-11 w-auto sm:h-13 lg:h-[60px]"
          />
        </a>

        <div className="flex items-center gap-3">
          <a
            href={header.ctaHref}
            className="hidden md:inline-flex h-12 lg:h-[72px] items-center justify-center rounded-full bg-white px-7 lg:px-8 text-sm lg:text-base font-medium text-ink transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {header.ctaLabel}
          </a>
          <MobileMenu
            links={header.navLinks}
            ctaLabel={header.ctaLabel}
            ctaHref={header.ctaHref}
          />
        </div>
      </div>
    </header>
  );
}
