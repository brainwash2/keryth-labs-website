import { expect, test } from '@playwright/test';

const publicCopy = {
  en: {
    aboutLanguages: 'English, French & Arabic',
    contactLanguages: 'English · French · Arabic',
    pricingQuestion: 'How do you scope and price a project?',
    pricingAnswer: 'Our website packages show starting prices to help you plan.',
    internationalQuestion: 'Do you work with clients outside Algeria?',
    internationalAnswer: 'collaborates remotely with local businesses and international teams in English, French, and Arabic.',
  },
  fr: {
    aboutLanguages: 'Français, anglais & arabe',
    contactLanguages: 'Français · Anglais · Arabe',
    pricingQuestion: 'Comment sont établies vos propositions et conditions ?',
    pricingAnswer: 'Nos formules de sites web affichent des prix de départ.',
    internationalQuestion: 'Travaillez-vous avec des clients hors d’Algérie ?',
    internationalAnswer: 'en français, en anglais et en arabe.',
  },
} as const;

for (const locale of ['en', 'fr', 'ar'] as const) {
  test(`${locale} enquiry consent discloses email delivery through Resend`, async ({ page }) => {
    await page.goto(`/${locale}/contact`, { waitUntil: 'domcontentloaded' });
    const consentLabel = page.locator('label').filter({
      has: page.locator('#enquiry-consent'),
    });
    await expect(consentLabel).toContainText('Resend');
  });
}

for (const locale of ['en', 'fr'] as const) {
  test(`${locale} public copy matches published languages and website starting prices`, async ({ page }) => {
    const copy = publicCopy[locale];
    await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('#about')).toContainText(copy.aboutLanguages);
    await expect(page.locator('#contact')).toContainText(copy.contactLanguages);

    await page.locator('#faq').getByRole('button', {
      name: copy.pricingQuestion,
      exact: true,
    }).click();
    await expect(page.locator('#faq')).toContainText(copy.pricingAnswer);

    await page.locator('#faq').getByRole('button', {
      name: copy.internationalQuestion,
      exact: true,
    }).click();
    await expect(page.locator('#faq')).toContainText(copy.internationalAnswer);
  });
}
