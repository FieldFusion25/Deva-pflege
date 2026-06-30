import Reveal from './Reveal';

const mapsQuery =
  'https://www.google.com/maps/search/?api=1&query=DEVA+Pflege+Schweiggerstra%C3%9Fe+18+90478+N%C3%BCrnberg';

export default function Contact() {
  return (
    <section id="kontakt" className="bg-surface2/50 py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="overflow-hidden rounded-[32px] border border-border bg-surface shadow-deep">
          <div className="grid lg:grid-cols-2">
            {/* CTA-Seite */}
            <div
              className="relative flex flex-col justify-center p-9 text-white md:p-12"
              style={{
                background:
                  'linear-gradient(145deg, var(--accent-soft) 0%, var(--accent) 60%)',
              }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-accent2/15 blur-2xl"
              />
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Kontakt
                </span>
                <h2 className="mt-4 font-display text-3xl font-medium leading-tight md:text-[2.5rem]">
                  Sprechen Sie mit uns — wir hören zu.
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-white/85">
                  Ein Anruf genügt. Wir beraten Sie unverbindlich und finden gemeinsam
                  heraus, wie wir Sie zu Hause am besten unterstützen können.
                </p>

                <a
                  href="tel:+4991125590347"
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-lg font-semibold text-accent shadow-sm transition-transform hover:scale-[1.02]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.3a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z" />
                  </svg>
                  0911 25590347
                </a>

                <div className="mt-7 flex items-center gap-2 text-sm text-white/80">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="m5 13 4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Direkte Abrechnung mit Pflege- und Krankenkasse
                </div>
              </Reveal>
            </div>

            {/* Info-Seite */}
            <div className="p-9 md:p-12">
              <Reveal delay={120}>
                <dl className="space-y-7">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Adresse
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={mapsQuery}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg text-text transition-colors hover:text-accent"
                      >
                        Schweiggerstraße 18
                        <br />
                        90478 Nürnberg
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Telefon
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href="tel:+4991125590347"
                        className="text-lg text-text transition-colors hover:text-accent"
                      >
                        0911 25590347
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      E-Mail
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href="mailto:info@devapflege.de"
                        className="text-lg text-text transition-colors hover:text-accent"
                      >
                        info@devapflege.de
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Erreichbarkeit
                    </dt>
                    <dd className="mt-1.5 text-lg leading-relaxed text-text">
                      Beratungstermine nach Vereinbarung.
                      <span className="block text-base text-muted">
                        Rufen Sie uns an — wir melden uns zuverlässig zurück.
                      </span>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
