type LogoProps = {
  className?: string;
};

/**
 * Wortmarke „DEVA Pflege" mit einer Mark, die ein Blatt und eine schützende
 * Hand andeutet — Wärme, Wachstum und Fürsorge zugleich.
 */
export default function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="36" y2="36">
            <stop offset="0" stopColor="var(--accent-soft)" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r="17.25" fill="url(#logoGrad)" />
        {/* Blatt / Hand */}
        <path
          d="M18 9c-4.9 0-7.6 3.3-7.6 7.4 0 4.5 3.6 7.9 7.6 10.6 4-2.7 7.6-6.1 7.6-10.6 0-4.1-2.7-7.4-7.6-7.4Z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M18 11.5v11.7M14.2 15.9 18 18.4l3.8-2.5"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* feiner Akzentpunkt */}
        <circle cx="18" cy="11.5" r="1.4" fill="var(--accent-2-soft)" />
      </svg>
      <span className="leading-none">
        <span className="font-display text-[1.4rem] font-semibold tracking-tight text-text">
          DEVA
        </span>
        <span className="ml-1.5 font-display text-[1.4rem] font-normal italic text-accent">
          Pflege
        </span>
      </span>
    </span>
  );
}
