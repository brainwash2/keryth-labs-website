import { expect, test } from '@playwright/test';

test('English landing page renders and exposes primary sections', async ({ page }) => {
  await page.goto('/en');
  await expect(page).toHaveTitle(/KERYTH LABS/i);
  await expect(page.locator('#work')).toBeAttached();
  await expect(page.locator('#services')).toBeAttached();
  await expect(page.locator('#engagement')).toBeVisible();
  await expect(page.locator('#contact')).toBeAttached();
});

test('pricing defaults to Algeria and switches all package prices to USD', async ({ page }) => {
  await page.goto('/en');
  const pricing = page.locator('#engagement');
  await expect(pricing.getByText('From 45,000 DZD')).toBeVisible();
  await expect(pricing.getByText('From 95,000 DZD')).toBeVisible();
  await expect(pricing.getByText('From 180,000 DZD')).toBeVisible();

  await pricing.getByRole('button', { name: 'International · USD' }).click();
  await expect(pricing.getByText('From $450')).toBeVisible();
  await expect(pricing.getByText('From $950')).toBeVisible();
  await expect(pricing.getByText('From $1,800')).toBeVisible();
  await expect(pricing.getByText('$100', { exact: true })).toBeVisible();
  await expect(pricing.getByText('$40 / month', { exact: true })).toBeVisible();

  await pricing.getByRole('button', { name: 'Algeria · DZD' }).click();
  await expect(pricing.getByText('From 45,000 DZD')).toBeVisible();
});

test('French locale renders translated pricing and locale navigation', async ({ page }) => {
  await page.goto('/fr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.locator('#engagement')).toContainText('Tarifs');
  await expect(page.locator('#engagement')).toContainText('À partir de 45 000 DZD');
  await page.locator('#engagement').getByRole('button', { name: 'International · USD' }).click();
  await expect(page.locator('#engagement')).toContainText('À partir de 450 $');
});

test('package CTA selects the matching enquiry option', async ({ page }) => {
  await page.goto('/en');
  const pricing = page.locator('#engagement');
  const signatureCard = pricing.locator('article').filter({ has: page.getByRole('heading', { name: 'Signature' }) });
  await signatureCard.getByRole('button', { name: 'Choose Signature' }).click();
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});

test('enquiry form validates required fields and generates a structured brief', async ({ page }) => {
  await page.goto('/en');
  const form = page.locator('#contact form');
  await form.getByRole('button', { name: 'Prepare project brief' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Please enter your name.' })).toBeVisible();
  await expect(page.getByRole('alert').filter({ hasText: 'Please enter a reply email address.' })).toBeVisible();

  await page.locator('#enquiry-name').fill('Test Client');
  await page.locator('#enquiry-email').fill('client@example.com');
  await page.locator('#enquiry-company').fill('Example Ltd');
  await page.locator('#enquiry-message').fill('We need a responsive business website with a clear service catalogue.');
  await page.locator('#enquiry-consent').check();
  await form.getByRole('button', { name: 'Prepare project brief' }).click();

  // The FAQ also uses role="region"; scope the assertion to the enquiry panel.
  const result = page.locator('#contact [aria-live="polite"]');
  await expect(result.getByRole('heading', { name: 'Your project brief is ready' })).toBeVisible();
  await expect(result.locator('pre')).toContainText('Test Client');
  await expect(result.locator('pre')).toContainText('client@example.com');
  await expect(result.locator('pre')).toContainText('Example Ltd');
  await expect(result.locator('pre')).toContainText('We need a responsive business website');
  const sendEmailLink = result.getByRole('link', { name: 'Send brief by email' });
  await expect(sendEmailLink).toHaveAttribute('href', /^mailto:sirmohamed6@gmail.com\\?/);
  await expect(sendEmailLink).toHaveAttribute('href', /body=/);
  await expect(result).toContainText('nothing is sent until you press Send');
});

test('contact section and footer expose the public email address', async ({ page }) => {
  await page.goto('/en');
  await expect(
    page.locator('#contact').getByRole('link', { name: /sirmohamed6@gmail.com/ })
  ).toHaveAttribute('href', 'mailto:sirmohamed6@gmail.com');
  await expect(
    page.locator('footer').getByRole('link', { name: 'sirmohamed6@gmail.com' })
  ).toHaveAttribute('href', 'mailto:sirmohamed6@gmail.com');
});

test('mobile hero places the featured build below the headline and actions', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile hero composition is only applicable at mobile viewport.');
  await page.goto('/en');

  const headingBox = await page.locator('#top h1').boundingBox();
  const actionsBox = await page.getByTestId('hero-actions').boundingBox();
  const featuredBox = await page.getByTestId('featured-build-mobile').boundingBox();

  if (!headingBox || !actionsBox || !featuredBox) {
    throw new Error('Expected mobile hero elements to have visible layout boxes.');
  }

  await expect(page.getByTestId('featured-build-mobile')).toBeVisible();
  expect(actionsBox.y).toBeGreaterThan(headingBox.y + headingBox.height - 1);
  expect(featuredBox.y).toBeGreaterThan(actionsBox.y + actionsBox.height - 1);
});

test('mobile navigation opens, navigates to contact, and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile navigation behavior is only applicable at mobile viewport.');
  await page.goto('/en');
  const menuButton = page.getByRole('button', { name: 'Menu' });
  await menuButton.click();
  await expect(page.locator('#mobile-menu-drawer')).toHaveClass(/open/);
  await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#mobile-menu-drawer')).not.toHaveClass(/open/);
});

test('mobile layout has no document-level horizontal overflow', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile overflow assertion is only applicable at mobile viewport.');
  await page.goto('/en');
  await page.waitForTimeout(500);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content, `Horizontal overflow: viewport=${dimensions.viewport}px, content=${dimensions.content}px`)
    .toBeLessThanOrEqual(dimensions.viewport + 1);
});
