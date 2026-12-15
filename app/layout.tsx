import type { Metadata } from 'next';
import { Bodoni_Moda, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KERYTH LABS — Independent Software Engineering Studio',
  description:
    'Independent software engineering studio founded by Aissa Mohammed in Algeria. Custom software, e-commerce platforms, AI engineering, automation, and digital products.',
  openGraph: {
    title: 'KERYTH LABS — Independent Software Engineering Studio',
    description:
      'Complex ideas. Engineered into reality. Custom software, digital products, e-commerce, and intelligent workflows.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KERYTH LABS — Independent Software Engineering Studio',
    description:
      'Complex ideas. Engineered into reality. Custom software, digital products, e-commerce, and intelligent workflows.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
