import { expect, test } from '@playwright/test';

const sectionTargets = [
  { name: 'hero', selector: '#top' },
  { name: 'work', selector: '#work' },
  { name: 'about', selector: '#about' },
  { name: 'services', selector: '#services' },
  { name: 'pricing', selector: '#engagement' },
  { name: 'process', selector: '#process' },
  { name: 'faq', selector: '#faq' },
  { name: 'contact', selector: '#contact' },
  { name: 'footer', selector: 'footer' },
] as const;

async function captureSection(
  page: Parameters<typeof test>[0] extends never ? never : import('@playwright/test').Page,
  testInfo: import('@playwright/test').TestInfo,
  locale: 'en' | 'fr',
  device: string,
  sectionName: string,
  selector: string
) {
  const section = page.locator(selector);
  await expect(section).toBeVisible();
  await section.scrollIntoViewIfNeeded();
  await section.screenshot({
    path: testInfo.outputPath(`${locale}-${device}-${sectionName}.png`),
    animations: 'disabled',
    caret: 'hide',
  });
}

test('captures visual audit evidence across locales and viewport sizes', async ({ page, isMobile }, testInfo) => {
  const device = isMobile ? 'mobile-360' : 'desktop';
  const widths = isMobile
    ? [{ width: 360, height: 800, label: 'mobile-360' }]
    : [
        { width: 1280, height: 900, label: 'desktop-1280' },
        { width: 1024, height: 900, label: 'desktop-1024' },
        { width: 768, height: 900, label: 'tablet-768' },
      ];

  for (const viewport of widths) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });

    for (const locale of ['en', 'fr'] as const) {
      await page.goto(`/${locale}`);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });

      await page.screenshot({
        path: testInfo.outputPath(`${locale}-${viewport.label}-full-page.png`),
        fullPage: true,
        animations: 'disabled',
        caret: 'hide',
      });

      // Detailed section crops at the primary desktop and narrow mobile widths.
      if (
        (isMobile && viewport.width === 360) ||
        (!isMobile && viewport.width === 1280)
      ) {
        for (const target of sectionTargets) {
          await captureSection(
            page,
            testInfo,
            locale,
            device,
            target.name,
            target.selector
          );
        }
      }
    }
  }

  // Exercise both visible UI outcomes with a mocked API. This never calls Resend.
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/en');
  await page.route('**/api/contact', async (route) => {
    const mode = route.request().headers()['x-qa-response-mode'];
    if (mode === 'success') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
    } else {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: false,
          code: 'email_not_configured',
          error: 'Email delivery is not configured.',
        }),
      });
    }
  });

  const fillEnquiry = async () => {
    await page.locator('#enquiry-name').fill('Visual QA Client');
    await page.locator('#enquiry-email').fill('visual-qa@example.test');
    await page.locator('#enquiry-company').fill('Example Test Studio');
    await page.locator('#enquiry-message').fill(
      'We need a responsive business website with a clear service catalogue.'
    );
    await page.locator('#enquiry-consent').check();
    await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();
  };

  await fillEnquiry();
  let panel = page.locator('#contact [aria-live="polite"]');
  await expect(panel.getByRole('heading', { name: 'Your project brief is ready' })).toBeVisible();
  await panel.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(panel.getByRole('alert')).toContainText('Online email delivery is not configured yet');
  await page.locator('#contact').screenshot({
    path: testInfo.outputPath('en-mobile-360-contact-unconfigured-fallback.png'),
    animations: 'disabled',
    caret: 'hide',
  });

  await panel.getByRole('button', { name: 'Edit enquiry' }).click();
  await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();
  panel = page.locator('#contact [aria-live="polite"]');

  // Replace the route with a success response for the second, separate UI state.
  await page.unroute('**/api/contact');
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });

  await panel.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(panel.getByRole('status')).toContainText('submitted successfully');
  await page.locator('#contact').screenshot({
    path: testInfo.outputPath('en-mobile-360-contact-success-mocked.png'),
    animations: 'disabled',
    caret: 'hide',
  });
});
