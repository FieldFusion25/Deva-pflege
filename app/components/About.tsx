import Image from 'next/image';
import Reveal from './Reveal';

const values = [
  {
    title: 'Der Mensch zuerst',
    text: 'Pflege beginnt mit Zuhören. Wir nehmen uns Zeit für Ihre Wünsche, Gewohnheiten und Ihren Rhythmus.',
  },
  {
    title: 'Vertraute Gesichter',
    text: 'Ein festes, eingespieltes Team begleitet Sie — kein ständiger Wechsel, sondern echte Beziehung.',
  },
  {
    title: 'Fachlich auf Augenhöhe',
    text: 'Qualifizierte Pflegekräfte, regelmäßig geschult, mit der nötigen Erfahrung für Grund- und Behandlungspflege.',
  },
];

export default function About() {
  return (
    <section id="ueber-uns" className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Foto */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -bottom-4 -left-4 right-10 top-8 -z-0 rounded-[32px] bg-surface2/70"
            />
            <div className="relative aspect-[5/6] overflow-hidden rounded-[28px] border border-border shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1534768654272-e97681c3a2c7?w=1200&q=80&auto=format&fit=crop"
                alt="Die kleine Hand eines Kindes ruht auf der Hand eines älteren Menschen — Nähe über Generationen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={{ objectPosition: '50% 45%' }}
              />
            </div>
            <div className="float-slow absolute -bottom-5 -right-4 hidden items-center gap-3 rounded-2xl border border-border bg-surface/95 px-5 py-4 shadow-float backdrop-blur-sm md:flex">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold text-white">
                DS
              </span>
              <span>
                <span className="block font-display text-lg font-semibold leading-tight text-text">
                  Demet Sengül
                </span>
                <span className="block text-sm text-muted">Inhaberin &amp; Leitung</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <Reveal className="order-1 lg:order-2" delay={120}>
          <span className="kicker">Über DEVA Pflege</span>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text md:text-[2.6rem]">
            Pflege, bei der der Mensch im Mittelpunkt steht.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              DEVA Pflege ist ein ambulanter Pflegedienst aus Nürnberg. Unter der
              Leitung von Demet Sengül begleiten wir Menschen in Nürnberg und Fürth
              in ihrem Zuhause — mit fachlicher Kompetenz und einer guten Portion
              Herzlichkeit.
            </p>
            <p>
              Wir wissen: Wer Pflege braucht, vertraut uns mehr an als nur die
              tägliche Versorgung. Deshalb arbeiten wir verlässlich, abgestimmt und
              respektvoll — damit Sie und Ihre Angehörigen sich getragen fühlen.
            </p>
          </div>

          <div className="mt-10 space-y-6 border-t border-border pt-8">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="m5 13 4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-lg font-semibold text-text">{v.title}</div>
                  <p className="mt-1 leading-relaxed text-muted">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
