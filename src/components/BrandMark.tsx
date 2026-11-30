export function BrandMark() {
  return (
    <svg
      className="h-[38px] w-[38px] shrink-0 transition-transform duration-300 group-hover:-rotate-4 group-hover:scale-105"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="9"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1.5"
      />
      <path
        d="M10 25V11H18.5M10 17.5H16.5"
        stroke="var(--text-primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 13.5C25.5 11.8 24 11 22.2 11C20.4 11 19.2 12 19.2 13.5C19.2 15.3 21 15.8 22.8 16.4C24.7 17 26 17.8 26 19.8C26 21.7 24.5 23 22.2 23C20.4 23 19.1 22.1 18.8 20.6"
        stroke="var(--accent-primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="26" cy="25" r="2" fill="var(--accent-primary)" />
    </svg>
  );
}
