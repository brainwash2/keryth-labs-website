import { expect, test } from '@playwright/test';

const locales = ['en', 'fr', 'ar'] as const;

for (const locale of locales) {
  test(`${locale} localized metadata exposes canonical, hreflang and Open Graph alternates`, async ({ page }) => {
    await page.goto(`/${locale}/contact`, { waitUntil: 'domcontentloaded' });

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', `https://keryth-labs-website.vercel.app/${locale}/contact`);

    for (const alternate of locales) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${alternate}"]`))
        .toHaveAttribute('href', `https://keryth-labs-website.vercel.app/${alternate}/contact`);
    }
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]'))
      .toHaveAttribute('href', 'https://keryth-labs-website.vercel.app/en/contact');

    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'KERYTH LABS');
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `https://keryth-labs-website.vercel.app/${locale}/contact`);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      locale === 'en' ? 'en_US' : locale === 'fr' ? 'fr_FR' : 'ar_DZ'
    );
    await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(2);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  });
}
