const items = [
  { value: '5,0 ★', label: 'Google-Bewertung' },
  { value: '29', label: 'Rezensionen' },
  { value: 'Nürnberg & Fürth', label: 'Versorgungsgebiet' },
  { value: 'Pflege- & Krankenkasse', label: 'Direkte Abrechnung' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-border bg-surface2/50">
      <div className="mx-auto grid max-w-content grid-cols-2 px-5 md:grid-cols-4 md:px-8">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={`group relative px-3 py-8 text-center transition-colors hover:bg-surface/40 md:py-10 ${
              i !== 0 ? 'md:border-l md:border-border' : ''
            } ${i === 1 ? 'border-l border-border md:border-l' : ''} ${
              i >= 2 ? 'border-t border-border md:border-t-0' : ''
            } ${i === 3 ? 'border-l border-border' : ''}`}
          >
            <div className="font-display text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent md:text-[1.65rem]">
              {item.value}
            </div>
            <div className="mt-1.5 text-xs uppercase tracking-wider text-muted md:text-[0.8rem]">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
