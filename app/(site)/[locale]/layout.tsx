import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { Noto_Sans_Arabic } from 'next/font/google';
import '@fontsource-variable/bodoni-moda/wght.css';
import '@fontsource-variable/bodoni-moda/wght-italic.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '../../globals.css';
import { SITE_URL } from '@/lib/site';

const arabicFont = Noto_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  preload: false,
  variable: '--font-arabic',
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: 'KERYTH LABS — Independent Software Engineering Studio',
  description:
    'Independent software engineering studio founded by Aissa Mohammed in Algeria. Custom software, e-commerce platforms, AI engineering, automation, and digital products.',
  openGraph: {
    title: 'KERYTH LABS — Independent Software Engineering Studio',
    description:
      'Complex ideas. Engineered into reality. Custom software, digital products, e-commerce, and intelligent workflows.',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'KERYTH LABS — Independent software engineering studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KERYTH LABS — Independent Software Engineering Studio',
    description:
      'Complex ideas. Engineered into reality. Custom software, digital products, e-commerce, and intelligent workflows.',
    images: ['/opengraph-image'],
  },
};

interface LocaleRootLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'fr' }, { locale: 'ar' }];
}

export default async function LocaleRootLayout({ children, params }: LocaleRootLayoutProps) {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'fr' && locale !== 'ar') notFound();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={locale === 'ar' ? arabicFont.variable : undefined}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
