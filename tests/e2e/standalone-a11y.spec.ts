import { expect, test } from '@playwright/test';

const routes = [
  '/work/radia-store',
  '/legal',
  '/privacy',
] as const;

for (const locale of ['en', 'fr', 'ar'] as const) {
  for (const route of routes) {
    test(`${locale}${route} exposes skip navigation, a main landmark, and all locale links`, async ({ page }) => {
      await page.goto(`/${locale}${route}`, { waitUntil: 'domcontentloaded' });

      const skipLink = page.locator('a.skip-link');
      await expect(skipLink).toHaveAttribute('href', '#main');
      await skipLink.focus();
      await expect(skipLink).toBeVisible();

      const main = page.locator('main#main');
      await expect(main).toHaveCount(1);
      await expect(main).toHaveAttribute('lang', locale);
      await expect(main).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');

      const navigationLandmarks = page.locator('header nav[aria-label]');
      await expect(navigationLandmarks).toHaveCount(2);

      const languageLinks = page.locator('header nav[aria-label] a[hreflang]');
      await expect(languageLinks).toHaveCount(3);
      for (const language of ['en', 'fr', 'ar'] as const) {
        const link = page.locator(`header nav[aria-label] a[hreflang="${language}"]`);
        await expect(link).toHaveAttribute('href', `/${language}${route}`);
        await expect(link).toHaveAttribute('lang', language);
        if (language === locale) {
          await expect(link).toHaveAttribute('aria-current', 'page');
        } else {
          await expect(link).not.toHaveAttribute('aria-current', 'page');
        }
      }
    });
  }
}
