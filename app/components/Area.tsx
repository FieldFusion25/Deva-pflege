import Reveal from './Reveal';

export default function Area() {
  return (
    <section className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="kicker">Versorgungsgebiet</span>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text md:text-[2.6rem]">
            Für Sie da — in Nürnberg und Fürth.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Unser Team ist in der gesamten Region rund um die Schweiggerstraße im
            Einsatz. Ob im Glockenhof, der Südstadt oder in Fürth — wir kommen zu
            Ihnen nach Hause.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {['Nürnberg', 'Fürth', 'Glockenhof', 'Südstadt', 'Wöhrd', 'Gleißhammer'].map(
              (city) => (
                <span
                  key={city}
                  className="cursor-default rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-text shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  {city}
                </span>
              )
            )}
          </div>
          <a
            href="tel:+4991125590347"
            className="mt-9 inline-flex items-center gap-2 font-semibold text-accent transition-opacity hover:opacity-70"
          >
            Liegt Ihr Wohnort im Gebiet? Fragen Sie uns
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </Reveal>

        {/* Stilisierte Karte */}
        <Reveal delay={120}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-border bg-surface2 shadow-float">
            <svg
              viewBox="0 0 400 300"
              className="h-full w-full"
              aria-label="Stilisierte Karte des Versorgungsgebiets Nürnberg und Fürth"
            >
              <defs>
                <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M28 0H0V28"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="400" height="300" fill="url(#grid)" />
              {/* Flusslinie (Pegnitz) */}
              <path
                d="M-10 150 C 80 120, 140 180, 220 150 S 360 120, 420 160"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.25"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Verbindung Fürth – Nürnberg */}
              <path
                d="M120 150 L 250 165"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
              {/* Fürth */}
              <g>
                <circle cx="120" cy="150" r="9" fill="var(--accent)" opacity="0.18" />
                <circle cx="120" cy="150" r="4" fill="var(--accent)" />
                <text x="120" y="134" textAnchor="middle" className="fill-text" fontSize="13" fontWeight="600">
                  Fürth
                </text>
              </g>
              {/* Nürnberg / Standort */}
              <g>
                <circle cx="250" cy="165" r="14" fill="var(--accent)" opacity="0.15">
                  <animate
                    attributeName="r"
                    values="14;20;14"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
                <path
                  d="M250 152c-5 0-9 4-9 9 0 6 9 14 9 14s9-8 9-14c0-5-4-9-9-9Z"
                  fill="var(--accent)"
                />
                <circle cx="250" cy="161" r="3" fill="#fff" />
                <text x="250" y="200" textAnchor="middle" className="fill-text" fontSize="13" fontWeight="600">
                  Nürnberg
                </text>
                <text x="250" y="216" textAnchor="middle" className="fill-muted" fontSize="10">
                  Schweiggerstraße 18
                </text>
              </g>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
