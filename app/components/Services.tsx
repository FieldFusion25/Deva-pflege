import Reveal from './Reveal';

type Service = {
  title: string;
  badge: string;
  text: string;
  points: string[];
  icon: JSX.Element;
};

const services: Service[] = [
  {
    title: 'Grundpflege',
    badge: 'SGB XI',
    text: 'Unterstützung bei den täglichen Dingen — würdevoll und in Ihrem eigenen Tempo.',
    points: ['Körperpflege & Hygiene', 'An- und Auskleiden', 'Mobilisation & Lagerung'],
    icon: (
      <path
        d="M12 12.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM5.5 19.5c0-3 2.9-5 6.5-5s6.5 2 6.5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: 'Behandlungspflege',
    badge: 'SGB V',
    text: 'Medizinische Versorgung auf ärztliche Verordnung — fachgerecht bei Ihnen zu Hause.',
    points: ['Medikamentengabe', 'Wundversorgung & Injektionen', 'Kompressionsstrümpfe'],
    icon: (
      <path
        d="M12 5v14M5 12h14M8.5 8.5l7 7M15.5 8.5l-7 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: 'Hauswirtschaft',
    badge: 'Alltag',
    text: 'Damit der Haushalt keine Last wird — wir entlasten Sie im Alltag.',
    points: ['Unterstützung im Haushalt', 'Einkäufe & Besorgungen', 'In Verbindung mit Pflege'],
    icon: (
      <path
        d="M4 11.5 12 5l8 6.5M6 10.5V19h12v-8.5M10 19v-4.5h4V19"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: 'Beratungsbesuche',
    badge: '§ 37.3 SGB XI',
    text: 'Persönliche Beratung bei Bezug von Pflegegeld — verständlich und unverbindlich.',
    points: ['Pflegeberatung zu Hause', 'Hilfe bei Anträgen', 'Klärung mit der Pflegekasse'],
    icon: (
      <path
        d="M5 6h14v9H9l-4 4V6Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
];

export default function Services() {
  return (
    <section id="leistungen" className="bg-surface2/50 py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <span className="kicker">Unsere Leistungen</span>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text md:text-[2.6rem]">
            Alles, was Sie zu Hause brauchen — aus einer Hand.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Von der täglichen Grundpflege bis zur medizinischen Versorgung: Wir stimmen
            jede Leistung individuell auf Sie ab und rechnen direkt mit Ihrer Pflege-
            und Krankenkasse ab.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="div" key={s.title} delay={i * 90}>
              <article className="lift group relative h-full overflow-hidden rounded-[20px] border border-border bg-surface p-7 shadow-soft hover:border-accent/40 hover:shadow-float">
                {/* dezenter Hover-Schimmer */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/0 blur-2xl transition-all duration-500 group-hover:bg-accent/10"
                />
                <div className="relative flex items-center justify-between">
                  <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-surface2 text-accent transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
                      {s.icon}
                    </svg>
                  </span>
                  <span className="rounded-full border border-border bg-bg/50 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-muted">
                    {s.badge}
                  </span>
                </div>
                <h3 className="relative mt-5 font-display text-xl font-semibold text-text">
                  {s.title}
                </h3>
                <p className="relative mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {s.text}
                </p>
                <ul className="relative mt-5 space-y-2.5 border-t border-border pt-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-text">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="m5 13 4 4L19 7"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
