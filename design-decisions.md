# Design-Decisions — DEVA Pflege

## Archetyp
`health-practice-calm` als Basis, warm aufgewertet (mehr Richtung „Zuhause/Geborgenheit"
statt kühl-klinisch). Die Standard-Mint-Palette wurde durch ein wärmeres Elfenbein +
tiefes Salbei-Grün ersetzt — Pflege im eigenen Zuhause soll sich warm und menschlich
anfühlen, nicht nach Praxis.

## Farbsystem
- --bg:        #F5F1EA  (warmes Elfenbein — „Zuhause")
- --surface:   #FFFFFF
- --surface-2: #EBF0EC  (sanfter Salbei-Ton für Bänder/Karten)
- --text:      #21302B  (tiefes warmes Grün-Slate)
- --muted:     #5E6B64
- --accent:    #2F6B5B  (tiefes Salbei/Tannengrün — ruhig, vertrauenswürdig, premium)
- --accent-2:  #C8A86B  (gedämpftes Gold — sehr sparsamer Wärme-Akzent)
- --border:    #E3DDD0

## Typografie
- Display: **Fraunces** (400/500/600 + Italic für Akzentworte) — charaktervolle,
  warme Serife; wirkt menschlich und hochwertig zugleich
- Body: **Inter** (400/500/600)

## Sektions-Reihenfolge
1. Nav (sticky, blur, Telefon-CTA)
2. Hero (editorial Split: große Headline + gerahmtes warmes Foto, Google-Trust-Pill)
3. TrustBar (5,0 ★ · 29 Bewertungen · Nürnberg & Fürth · Direktabrechnung)
4. About (Demet Sengül, Philosophie — Vertrauen ist hier alles)
5. Services (4 Leistungs-Karten mit Inline-SVG-Icons, sanfter Hover-Lift)
6. Process (4-Schritte-Ablauf mit Verbindungslinie — senkt die Hemmschwelle)
7. QuoteBand (vollflächiges Salbei-Band mit großem Fraunces-Pull-Quote)
8. Reviews (3 echte Google-Stimmen als Karten)
9. Area (Versorgungsgebiet Nürnberg & Fürth, ruhig)
10. Contact (Telefon prominent, Adresse mit Maps-Link, Kostenträger-Hinweis)
11. Footer (Impressum/Datenschutz-Anker, §5 TMG)

## UI/UX-Prinzipien
- Mobile-First, großzügiger Whitespace, große Touch-Targets (Zielgruppe Angehörige/Senioren)
- Telefon ist der primäre Call-to-Action (nicht Formular)
- Dezente Scroll-Reveal-Animationen (fade/slide-up), `prefers-reduced-motion` respektiert
- Sehr feines Grain-Overlay für Premium-Textur
- KEIN custom Cursor / kein aggressiver Parallax (unpassend für die Zielgruppe) —
  Premium = Zurückhaltung
- Eigenes SVG-Wortmarken-Logo „DEVA" mit Blatt/Herz-Mark

## Farbwelt-Update — Blau-Weiß (final, Kundenwunsch)
Auf klassisch-medizinisches Blau-Weiß umgestellt: seriös, vertrauensvoll, viel Weiß.
- --bg:        #F5F8FC  (sehr helles, kühles Blau-Weiß)
- --surface-2: #E9F1FA  (zarter Blau-Tint für Bänder/Karten)
- --text:      #14253B  (tiefes Marineblau-Slate)
- --accent:    #1F5F9E  (Vertrauens-Blau)
- --accent-2:  #4FA8D8  (helleres Himmelblau — Unterstrich/Highlights)
- Favicon, Hero-Auren, Quote-/Bild-Overlays auf Blau-Töne angepasst.

## Farbwelt-Zwischenstand — Warmes Blau-Grün (Teal, verworfen)
Auf Kundenwunsch von Salbei/Gold auf eine medizinisch-frische, aber warme
Teal-Palette umgestellt. Frischer & gesundheitstypischer, ohne kühl-klinisch zu wirken.
- --bg:        #F6F3EC  (warmer Sand)
- --surface-2: #E4EFEE  (Aqua-Tint für Bänder/Karten)
- --text:      #18302F  (tiefes Teal-Slate)
- --accent:    #156C72  (Teal — vertrauensvoll, frisch)
- --accent-2:  #E08A6B  (warme Koralle — sparsamer Wärme-Akzent statt Gold)
- Favicon, Hero-Auren, Quote-/Bild-Overlays auf Teal/Koralle angepasst.

## Editorial-Premium-Upgrade (Redesign)
Vom soliden Praxis-Layout zu einem Boutique-Marken-Auftritt auf Weltklasse-Niveau —
mehr Charakter, Tiefe und Choreografie, ohne die warme Salbei-Identität zu verlieren.

- **Farbsystem erweitert**: zusätzliche Soft-Töne (`--accent-soft`, `--accent-2-soft`,
  `--border-strong`, `--bg-deep`) für sanfte Verläufe & Layering; warmer
  Radial-Gradient-Hintergrund (fixed) statt flacher Fläche.
- **Hero neu komponiert**: dramatische Fraunces-Skala (bis 4,4rem), `text-gradient`
  + handgezeichneter Gold-Unterstrich auf „besten Händen", Foto mit versetztem
  Akzent-Rahmen dahinter, zwei schwebende Glas-Pills (100 % / Direktabrechnung),
  echtes mehrfarbiges Google-Logo in der Trust-Pill.
- **Tiefe & Schatten-Token**: `.shadow-soft / .shadow-float / .shadow-deep` und
  `.glass` (Backdrop-Blur) für konsistentes Layering.
- **Animation choreografiert**: gestaffelte Reveals, `.reveal-clip` (Clip-Reveal),
  `.float-slow` für schwebende Karten — alles `prefers-reduced-motion`-sicher.
- **Sektionen aufgewertet**: Service-Karten mit Hover-Schimmer & Icon-Skalierung,
  Process mit Akzent-Verlaufslinie + Hover-Marker, Reviews mit Google-Badge,
  Anführungszeichen-Wasserzeichen & farbigen Avataren, TrustBar mit Serifen-Zahlen
  & Trenn-Linien, Kontakt-Panel mit Verlauf + Akzent-Aura.
- **Mobile-Conversion**: einblendender Sticky-Call-Button (`MobileCallBar`) ab ~600px
  Scroll-Tiefe.
- **Nav**: animierter Underline-Hover, Telefon-CTA mit Icon & Lift, stärkerer
  Blur/Schatten im Scrolled-State.
