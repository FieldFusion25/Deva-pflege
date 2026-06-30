import Image from 'next/image';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      {/* sanfte Hintergrund-Auren */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-32 h-[560px] w-[560px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(21,108,114,0.20) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(224,138,107,0.16) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto grid max-w-content items-center gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-24">
        {/* Text */}
        <div className="relative z-10 max-w-xl reveal is-visible">
          <span className="kicker flex-wrap">Ambulanter Pflegedienst · Nürnberg &amp; Fürth</span>

          <h1 className="display-balance mt-6 font-display text-[2.85rem] font-medium leading-[1.02] text-text sm:text-6xl lg:text-[4.4rem]">
            Zu&nbsp;Hause in den{' '}
            <span className="relative inline-block italic font-normal text-gradient">
              besten&nbsp;Händen
              <svg
                aria-hidden
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-3 w-full text-accent2"
              >
                <path
                  d="M3 12 C 70 4, 140 4, 297 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            Wir begleiten Sie und Ihre Angehörigen mit professioneller Pflege dort,
            wo Sie sich am wohlsten fühlen: in den eigenen vier Wänden. Einfühlsam,
            zuverlässig und genau auf Ihre Situation abgestimmt.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="tel:+4991125590347"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-4 text-base font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-accentSoft hover:shadow-float"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="transition-transform group-hover:rotate-12"
              >
                <path
                  d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.3a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z"
                  fill="currentColor"
                />
              </svg>
              0911 25590347
            </a>
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-borderStrong bg-surface/70 px-7 py-4 text-base font-semibold text-text backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
            >
              Unverbindlich beraten lassen
            </a>
          </div>

          {/* Google-Trust-Pill */}
          <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-border bg-surface/80 px-4 py-2.5 shadow-soft backdrop-blur-sm">
            <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden>
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3a7.2 7.2 0 0 1-10.7-3.8h-4v3.1A12 12 0 0 0 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.3 14.3a7.1 7.1 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5A12 12 0 0 0 1.3 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z"
              />
            </svg>
            <div className="flex items-center gap-0.5 text-accent2" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="m12 2 2.9 6.3 6.9.7-5.1 4.6 1.4 6.7L12 17.8 5.9 20.6l1.4-6.7L2.2 9.3l6.9-.7L12 2Z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-semibold text-text">5,0</span>
            <span className="h-3.5 w-px bg-border" />
            <span className="text-sm text-muted">29 Google-Bewertungen</span>
          </div>
        </div>

        {/* Foto-Komposition */}
        <div className="relative reveal is-visible" style={{ transitionDelay: '120ms' }}>
          <div className="relative">
            {/* Akzent-Rahmen hinter dem Bild */}
            <div
              aria-hidden
              className="absolute -right-3 -top-3 bottom-6 left-10 -z-0 rounded-[32px] border border-accent2/40 md:-right-5 md:-top-5"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-border shadow-deep">
              <Image
                src="https://images.unsplash.com/photo-1543333995-a78aea2eee50?w=1400&q=80&auto=format&fit=crop"
                alt="Pflegekraft begleitet eine Person im Rollstuhl bei einem Spaziergang im warmen Abendlicht"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={{ objectPosition: '28% 62%' }}
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 50%, rgba(18,48,47,0.32) 100%)',
                }}
              />
            </div>

            {/* schwebende Info-Karte: 100% zu Hause */}
            <div className="float-slow absolute -bottom-7 -left-4 hidden rounded-2xl border border-border bg-surface/90 px-5 py-4 shadow-float backdrop-blur-sm sm:block md:-left-9">
              <div className="font-display text-2xl font-semibold text-accent">100 %</div>
              <div className="mt-0.5 text-sm leading-snug text-muted">
                Pflege bei Ihnen<br />zu Hause
              </div>
            </div>

            {/* schwebende Info-Karte: Direktabrechnung */}
            <div className="float-slow absolute right-4 top-8 hidden items-center gap-2.5 rounded-full border border-border bg-surface/90 px-4 py-2.5 shadow-float backdrop-blur-sm md:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="m5 13 4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-medium text-text">Direkt mit der Kasse</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
