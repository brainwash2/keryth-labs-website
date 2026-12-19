import { expect, test } from '@playwright/test';

const languageCopy = {
  en: {
    languages: 'English · French · Arabic',
    pricingQuestion: 'How do you scope and price a project?',
    pricingAnswer: 'Our predefined website packages show starting prices on the Pricing page.',
    clientQuestion: 'Do you work with clients outside Algeria?',
    clientAnswer: 'The studio communicates in English, French, and Arabic.',
  },
  fr: {
    languages: 'Français · Anglais · Arabe',
    pricingQuestion: 'Comment sont établies vos propositions et conditions ?',
    pricingAnswer: 'Les offres de sites web prédéfinies affichent leurs prix de départ sur la page Tarifs.',
    clientQuestion: 'Travaillez-vous avec des clients hors d’Algérie ?',
    clientAnswer: 'Les échanges sont possibles en français, en anglais et en arabe.',
  },
} as const;

for (const locale of ['en', 'fr'] as const) {
  test(`${locale} public copy aligns supported languages and published starting prices`, async ({ page }) => {
    const copy = languageCopy[locale];
    await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });

    await expect(page.locator('#about')).toContainText(copy.languages);
    await expect(page.locator('#contact')).toContainText(copy.languages);

    const pricingQuestion = page.locator('#faq').getByRole('button', {
      name: copy.pricingQuestion,
      exact: true,
    });
    await pricingQuestion.click();
    await expect(page.locator('#faq')).toContainText(copy.pricingAnswer);

    const clientQuestion = page.locator('#faq').getByRole('button', {
      name: copy.clientQuestion,
      exact: true,
    });
    await clientQuestion.click();
    await expect(page.locator('#faq')).toContainText(copy.clientAnswer);
  });
}
