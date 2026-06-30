import Reveal from './Reveal';

const steps = [
  {
    n: '01',
    title: 'Ihr Anruf',
    text: 'Sie melden sich telefonisch bei uns — kostenlos und völlig unverbindlich.',
  },
  {
    n: '02',
    title: 'Kennenlernen',
    text: 'Wir besuchen Sie zu Hause, hören zu und klären gemeinsam Ihren Bedarf.',
  },
  {
    n: '03',
    title: 'Ihr Pflegeplan',
    text: 'Sie erhalten ein individuelles Konzept — abgestimmt auf Sie und Ihre Kostenträger.',
  },
  {
    n: '04',
    title: 'Wir sind da',
    text: 'Ein festes Team beginnt die Versorgung — verlässlich und vertraut.',
  },
];

export default function Process() {
  return (
    <section id="ablauf" className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
      <Reveal className="max-w-2xl">
        <span className="kicker">So einfach geht's</span>
        <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text md:text-[2.6rem]">
          In vier ruhigen Schritten zu Ihrer Pflege.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Der erste Schritt fällt oft am schwersten. Bei uns ist er ganz einfach — und
          Sie gehen ihn nicht allein.
        </p>
      </Reveal>

      <div className="relative mt-16">
        {/* Verbindungslinie (Desktop) */}
        <div
          aria-hidden
          className="absolute left-7 right-7 top-7 hidden h-px lg:block"
          style={{
            background:
              'linear-gradient(90deg, var(--accent) 0%, var(--border) 40%, var(--border) 100%)',
          }}
        />
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <Reveal as="div" key={step.n} delay={i * 110} className="group relative">
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface font-display text-lg font-semibold text-accent shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                {step.n}
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-text">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
