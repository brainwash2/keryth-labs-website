import type { Metadata } from 'next';
import '@fontsource-variable/bodoni-moda/wght.css';
import '@fontsource-variable/bodoni-moda/wght-italic.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './globals.css';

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

interface RootLayoutProps {
  children: React.ReactNode;
  params?: Promise<{ locale?: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = params ? await params : {};
  const lang = locale === 'fr' ? 'fr' : 'en';

  return (
    <html lang={lang}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
