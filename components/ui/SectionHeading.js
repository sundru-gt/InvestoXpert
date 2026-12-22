// Shared section header pattern used across light and dark homepage bands.

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {eyebrow && (
        <p className="text-sm md:text-base font-medium uppercase tracking-tight text-brand">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-xl md:text-2xl font-medium tracking-tight ${
          dark ? "text-white" : "text-ink-strong"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-xs md:text-sm font-light leading-relaxed max-w-xl ${
            dark ? "text-white/75" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
