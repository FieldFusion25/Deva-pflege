import Reveal from './Reveal';

const reviews = [
  {
    text: 'Der ambulante Pflegedienst leistet hervorragende Arbeit. Die Pflege ist professionell, einfühlsam und immer auf die individuelle Situation abgestimmt.',
    author: 'Engin Büyük',
    when: 'Google-Rezension',
  },
  {
    text: 'Ein großes Dankeschön und Lob an den Deva Pflegedienst! Zuverlässig, kompetent, einfache Abwicklung und viel Professionalität und Erfahrung.',
    author: 'Petra Haida',
    when: 'Google-Rezension',
  },
  {
    text: 'Wir sind absolut begeistert vom Pflegedienst Deva! Das Team überzeugt durch Professionalität und echte Herzlichkeit.',
    author: 'Alfred',
    when: 'Google-Rezension',
  },
];

export default function Reviews() {
  return (
    <section id="stimmen" className="bg-surface2/50 py-20 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="kicker">Stimmen unserer Patienten</span>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text md:text-[2.6rem]">
              Vertrauen, das man weiterempfiehlt.
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface px-5 py-4 shadow-soft">
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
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
            <span className="h-8 w-px bg-border" />
            <span className="font-display text-3xl font-semibold text-text">5,0</span>
            <div>
              <div className="flex gap-0.5 text-accent2" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="m12 2 2.9 6.3 6.9.7-5.1 4.6 1.4 6.7L12 17.8 5.9 20.6l1.4-6.7L2.2 9.3l6.9-.7L12 2Z" />
                  </svg>
                ))}
              </div>
              <div className="mt-0.5 text-xs text-muted">29 Bewertungen auf Google</div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal as="figure" key={r.author} delay={i * 110}>
              <figure className="lift relative flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-surface p-7 shadow-soft hover:border-accent/40 hover:shadow-float">
                {/* dezentes Anführungszeichen */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-4 font-display text-[7rem] leading-none text-accent/5"
                >
                  &rdquo;
                </span>
                <div className="flex gap-0.5 text-accent2" aria-hidden>
                  {[0, 1, 2, 3, 4].map((j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="m12 2 2.9 6.3 6.9.7-5.1 4.6 1.4 6.7L12 17.8 5.9 20.6l1.4-6.7L2.2 9.3l6.9-.7L12 2Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="relative mt-5 flex-1 font-display text-lg leading-relaxed text-text">
                  „{r.text}"
                </blockquote>
                <figcaption className="relative mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent font-display font-semibold text-white">
                    {r.author.charAt(0)}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-text">
                      {r.author}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden>
                        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
                        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3a7.2 7.2 0 0 1-10.7-3.8h-4v3.1A12 12 0 0 0 12 24Z" />
                        <path fill="#FBBC05" d="M5.3 14.3a7.1 7.1 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
                        <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5A12 12 0 0 0 1.3 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z" />
                      </svg>
                      {r.when}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
