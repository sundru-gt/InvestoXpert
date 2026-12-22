import Image from "next/image";

export default function Footer({ brand, footer }) {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 xl:px-[80px] lg:py-[80px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[330px_324px_1fr_1fr] lg:gap-10 xl:gap-14">
          <div className="flex flex-col gap-6">
            <a href="#top" aria-label={`${brand.name} Home`} className="w-fit">
              <Image
                src={brand.logoLight}
                alt={`${brand.name} logo`}
                width={142}
                height={60}
                className="h-[60px] w-auto"
              />
            </a>
            <p className="text-sm font-light leading-6 text-white/80">
              {footer.description}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-base font-semibold text-white">Contact Us</h2>
            <p className="text-sm font-light leading-6 text-white/80">
              {footer.address}
            </p>
            <p className="text-sm font-light text-white/80">
              CALL US:{" "}
              <a
                href={`tel:+91${footer.phone}`}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                {footer.phone}
              </a>
            </p>
            <p className="text-sm font-light text-white/80">
              MAIL US:{" "}
              <a
                href={`mailto:${footer.email}`}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                {footer.email}
              </a>
            </p>
          </div>

          <nav aria-label="Company links" className="flex flex-col gap-3">
            <h2 className="text-base font-semibold text-white">Contact Us</h2>
            <ul className="flex flex-col gap-2.5 text-sm font-light text-white/80">
              {footer.companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources" className="flex flex-col gap-3">
            <h2 className="text-base font-semibold text-white">Resources</h2>
            <ul className="flex flex-col gap-2.5 text-sm font-light text-white/80">
              {footer.resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
