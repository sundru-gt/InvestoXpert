// Small inline arrow glyph keeps buttons crisp without extra SVG requests.

export function ArrowRight({ className = "w-3 h-3" }) {
  return (
    <svg
      viewBox="0 0 12 10"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 5h9.5M6.5 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
