import Image from 'next/image';
import Reveal from './Reveal';

export default function QuoteBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1587556930720-58ec521056a5?w=1800&q=80&auto=format&fit=crop"
          alt="Pflegekraft und ältere Dame teilen einen warmen, vertrauten Moment"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(120deg, rgba(24,46,40,0.95) 0%, rgba(24,46,40,0.82) 50%, rgba(24,46,40,0.55) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-content px-5 py-24 md:px-8 md:py-36">
        <Reveal className="max-w-3xl">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
            className="text-accent2"
          >
            <path
              d="M10 11H6.5C6 8.5 7.5 7 10 6.8V5C6 5.2 4 7.5 4 11.5V18h6v-7Zm10 0h-3.5c-.5-2.5 1-4 3.5-4.2V5c-4 .2-6 2.5-6 6.5V18h6v-7Z"
              fill="currentColor"
            />
          </svg>
          <blockquote className="display-balance mt-7 font-display text-3xl font-normal italic leading-snug text-white md:text-[2.9rem] md:leading-[1.18]">
            „Gute Pflege sieht man nicht nur — man spürt sie. In jedem Handgriff, in
            jedem Wort und in dem guten Gefühl, nicht allein zu sein."
          </blockquote>
          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-12 bg-accent2" />
            <p className="text-sm uppercase tracking-[0.22em] text-white/75">
              DEVA Pflege · Nürnberg &amp; Fürth
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
