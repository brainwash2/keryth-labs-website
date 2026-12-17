import { expect, test } from '@playwright/test';

for (const locale of ['en', 'fr'] as const) {
  for (const route of ['work', 'services', 'pricing', 'about', 'contact'] as const) {
    test(`${locale}/${route} renders with the correct document language and one page heading`, async ({ page }) => {
      await page.goto(`/${locale}/${route}`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('footer')).toBeAttached();
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('main')).toHaveAttribute('lang', locale);
    });
  }
}

for (const locale of ['en', 'fr'] as const) {
  test(`${locale} homepage uses the matching server-rendered document language`, async ({ page }) => {
    await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
  });
}

test('primary navigation opens standalone pages and language switching preserves the page', async ({ page, isMobile }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Work' }).click();
  } else {
    await page.locator('#nav nav[aria-label="Main navigation"]').getByRole('link', { name: 'Work' }).click();
  }
  await expect(page).toHaveURL((url) => url.pathname === '/en/work');
  await expect(page.locator('main h1')).toContainText('Selected');

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Français' }).click();
  } else {
    await page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'FR' }).click();
  }
  await expect(page).toHaveURL((url) => url.pathname === '/fr/work');
  await expect(page.locator('main h1')).toBeVisible();
});

test('service selection preselects the enquiry on the standalone contact page', async ({ page }) => {
  await page.goto('/en/services', { waitUntil: 'domcontentloaded' });
  await page.locator('#services .svc-row').filter({ hasText: 'E-commerce development' }).click();
  await expect(page).toHaveURL(/\/en\/contact\?projectType=ecommerce$/);
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
});

test('pricing ecommerce CTA preselects the enquiry type', async ({ page }) => {
  await page.goto('/fr/pricing', { waitUntil: 'domcontentloaded' });
  await page.getByTestId('ecommerce-offer').getByRole('button', { name: 'Parlons de votre boutique' }).click();
  await expect(page).toHaveURL(/\/fr\/contact\?projectType=ecommerce$/);
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
});

test('work index exposes all four case studies and live project links', async ({ page }) => {
  await page.goto('/en/work', { waitUntil: 'domcontentloaded' });
  const cards = page.locator('#work article');
  await expect(cards).toHaveCount(4);
  await expect(cards.first().getByRole('link', { name: 'Read case study: RADIA STORE' })).toHaveAttribute(
    'href',
    '/en/work/radia-store'
  );
  await expect(cards.nth(3).getByRole('link', { name: 'View prototype' })).toHaveAttribute(
    'href',
    'https://cryptobrainnews.vercel.app/'
  );
});
