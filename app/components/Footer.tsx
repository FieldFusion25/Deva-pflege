import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-content px-5 py-14 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 leading-relaxed text-muted">
              Ambulanter Pflegedienst in Nürnberg und Fürth. Würdevolle Pflege zu
              Hause — einfühlsam, kompetent und individuell.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                Navigation
              </div>
              <nav className="mt-4 flex flex-col gap-2.5 text-sm">
                <a href="#ueber-uns" className="text-text transition-colors hover:text-accent">
                  Über uns
                </a>
                <a href="#leistungen" className="text-text transition-colors hover:text-accent">
                  Leistungen
                </a>
                <a href="#ablauf" className="text-text transition-colors hover:text-accent">
                  Ablauf
                </a>
                <a href="#kontakt" className="text-text transition-colors hover:text-accent">
                  Kontakt
                </a>
              </nav>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                Kontakt
              </div>
              <div className="mt-4 flex flex-col gap-2.5 text-sm">
                <a href="tel:+4991125590347" className="text-text transition-colors hover:text-accent">
                  0911 25590347
                </a>
                <a href="mailto:info@devapflege.de" className="text-text transition-colors hover:text-accent">
                  info@devapflege.de
                </a>
                <span className="text-muted">
                  Schweiggerstraße 18
                  <br />
                  90478 Nürnberg
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-7 text-sm text-muted sm:flex-row sm:items-center">
          <div>© {year} DEVA Pflege · Inhaberin Demet Sengül</div>
          <nav className="flex gap-6">
            <a href="#impressum" className="transition-colors hover:text-text">
              Impressum
            </a>
            <a href="#datenschutz" className="transition-colors hover:text-text">
              Datenschutz
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
