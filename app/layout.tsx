import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DEVA Pflege — Ambulanter Pflegedienst in Nürnberg & Fürth',
  description:
    'Würdevolle ambulante Pflege zu Hause in Nürnberg und Fürth: Grundpflege, Behandlungspflege und hauswirtschaftliche Versorgung — einfühlsam, kompetent und individuell. 5,0 ★ auf Google.',
  metadataBase: new URL('https://www.devapflege.de'),
  openGraph: {
    title: 'DEVA Pflege — Ambulanter Pflegedienst in Nürnberg & Fürth',
    description:
      'Würdevolle ambulante Pflege zu Hause in Nürnberg und Fürth. Einfühlsam, kompetent, individuell.',
    locale: 'de_DE',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
