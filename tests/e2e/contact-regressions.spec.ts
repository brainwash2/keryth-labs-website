import { expect, test } from '@playwright/test';

const customEngineeringTypes = [
  'custom-software',
  'ai-engineering',
  'automation',
  'digital-product',
] as const;

for (const projectType of customEngineeringTypes) {
  test(`standalone contact defaults ${projectType} enquiries to an undecided engagement`, async ({ page }) => {
    await page.goto(`/en/contact?projectType=${projectType}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#enquiry-project-type')).toHaveValue(projectType);
    await expect(page.locator('#enquiry-engagement')).toHaveValue('undecided');
  });
}

test('standalone contact preserves an explicit engagement query selection', async ({ page }) => {
  await page.goto('/en/contact?projectType=custom-software&engagement=product', {
    waitUntil: 'domcontentloaded',
  });
  await expect(page.locator('#enquiry-project-type')).toHaveValue('custom-software');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});

test('invalid enquiry submission focuses the first invalid field', async ({ page }) => {
  await page.goto('/en/contact', { waitUntil: 'domcontentloaded' });
  await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();
  await expect(page.locator('#enquiry-name')).toBeFocused();
  await expect(page.locator('#enquiry-name')).toHaveAttribute('aria-invalid', 'true');
});

for (const locale of ['en', 'fr', 'ar'] as const) {
  test(`${locale} enquiry consent clearly discloses email delivery through Resend`, async ({ page }) => {
    await page.goto(`/${locale}/contact`, { waitUntil: 'domcontentloaded' });
    const consentLabel = page.locator('label').filter({ has: page.locator('#enquiry-consent') });
    await expect(consentLabel).toContainText('Resend');
  });
}

test('contact form displays a distinct rate-limit message and keeps the retry action available', async ({ page }) => {
  await page.goto('/en/contact', { waitUntil: 'domcontentloaded' });
  await page.locator('#enquiry-name').fill('Test Client');
  await page.locator('#enquiry-email').fill('client@example.com');
  await page.locator('#enquiry-message').fill(
    'We need a custom internal tool to improve a multi-step business workflow.'
  );
  await page.locator('#enquiry-consent').check();
  await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();

  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 429,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        code: 'rate_limited',
        error: 'Please wait before sending another enquiry.',
      }),
    });
  });

  const brief = page.locator('#contact-brief');
  await brief.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(brief.getByRole('alert')).toContainText(
    'Too many enquiries were sent from this connection'
  );
  await expect(brief.getByRole('button', { name: 'Try again' })).toBeVisible();
});
