import { expect, test } from '@playwright/test';

const customEngineeringTypes = [
  'custom-software',
  'ai-engineering',
  'automation',
  'digital-product',
] as const;

test('standalone contact defaults custom software to an undecided engagement', async ({ page }) => {
  await page.goto('/en/contact', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#enquiry-project-type')).toHaveValue('custom-software');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('undecided');
});

for (const projectType of customEngineeringTypes) {
  test(`standalone contact defaults ${projectType} enquiries to undecided`, async ({ page }) => {
    await page.goto(`/en/contact?projectType=${projectType}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#enquiry-project-type')).toHaveValue(projectType);
    await expect(page.locator('#enquiry-engagement')).toHaveValue('undecided');
  });
}

test('standalone contact preserves an explicit engagement query parameter', async ({ page }) => {
  await page.goto('/en/contact?projectType=custom-software&engagement=product', {
    waitUntil: 'domcontentloaded',
  });
  await expect(page.locator('#enquiry-project-type')).toHaveValue('custom-software');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});
