import { expect, test } from '@playwright/test';

const arabicRoutes = [
  '/ar',
  '/ar/work',
  '/ar/services',
  '/ar/pricing',
  '/ar/about',
  '/ar/contact',
  '/ar/legal',
  '/ar/privacy',
  '/ar/work/radia-store',
  '/ar/work/abc-store',
  '/ar/work/dzwire-news',
  '/ar/work/cryptobrainnews',
] as const;

test('Arabic homepage declares RTL and renders the full localized studio content', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('main')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('main')).toHaveAttribute('dir', 'rtl');

  await expect(page.locator('#work')).toContainText('أعمالنا');
  await expect(page.locator('#about')).toContainText('من نحن');
  await expect(page.locator('#services')).toContainText('الخدمات');
  await expect(page.locator('#engagement')).toContainText('الأسعار');
  await expect(page.locator('#process')).toContainText('منهجية العمل');
  await expect(page.locator('#contact')).toContainText('التواصل');

  if (isMobile) {
    const menuButton = page.getByRole('button', { name: 'القائمة' });
    await expect(menuButton).toBeInViewport();
    await menuButton.click();
    const languageNav = page.locator('#mobile-menu-drawer').getByRole('navigation', { name: 'اللغة' });
    await expect(languageNav.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en');
    await expect(languageNav.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr');
    await expect(languageNav.getByRole('link', { name: 'العربية' })).toHaveAttribute('aria-current', 'page');
  } else {
    const languageNav = page.getByRole('navigation', { name: 'اللغة' });
    await expect(languageNav.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/en');
    await expect(languageNav.getByRole('link', { name: 'FR' })).toHaveAttribute('href', '/fr');
    await expect(languageNav.getByRole('link', { name: 'AR' })).toHaveAttribute('aria-current', 'page');
  }
});

test('all Arabic standalone and case-study routes render with RTL document metadata', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const route of arabicRoutes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), `Expected ${route} to return HTTP 200`).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1').first()).toBeVisible();
  }
});

test('Arabic pages publish canonical URLs and EN/FR/AR language alternates', async ({ page }) => {
  await page.goto('/ar/work/abc-store', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/ar/work/abc-store'
  );
  for (const locale of ['en', 'fr', 'ar'] as const) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${locale}"]`)).toHaveAttribute(
      'href',
      `https://keryth-labs-website.vercel.app/${locale}/work/abc-store`
    );
  }

  const sitemap = await page.request.get(new URL('/sitemap.xml', page.url()).toString());
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain('https://keryth-labs-website.vercel.app/ar');
  expect(xml).toContain('https://keryth-labs-website.vercel.app/ar/work/cryptobrainnews');
});

test('Arabic layout has no horizontal overflow at mobile, tablet and desktop widths', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/ar', { waitUntil: 'domcontentloaded' });

    const marquee = page.locator('.marquee-band');
    await expect(marquee).toHaveAttribute('dir', 'ltr');
    await expect(marquee.locator('.mq-item b').first()).toHaveAttribute('dir', 'auto');

    const dimensions = await page.evaluate(() => {
      const viewport = document.documentElement.clientWidth;
      const offenders = Array.from(document.querySelectorAll<HTMLElement>('body *'))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            tag: element.tagName.toLowerCase(),
            id: element.id || undefined,
            className: typeof element.className === 'string' ? element.className : undefined,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            position: style.position,
            overflowX: style.overflowX,
          };
        })
        .filter((item) => item.left < -1 || item.right > viewport + 1)
        .filter((item) => item.position !== 'fixed')
        .slice(0, 8);
      return {
        viewport,
        content: document.documentElement.scrollWidth,
        offenders,
      };
    });
    expect(
      dimensions.content,
      `Arabic homepage overflows at ${width}px: content=${dimensions.content}px; offenders=${JSON.stringify(dimensions.offenders)}`
    ).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});

test('Arabic contact fields preserve RTL text and LTR email entry', async ({ page }) => {
  await page.goto('/ar/contact', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

  const email = page.locator('#enquiry-email');
  const message = page.locator('#enquiry-message');
  await expect(email).toHaveCSS('direction', 'ltr');
  await expect(message).toHaveCSS('text-align', 'right');

  await email.fill('client@example.com');
  await message.fill('نحتاج إلى منصة رقمية لإدارة طلبات العملاء.');
  await expect(email).toHaveValue('client@example.com');
  await expect(message).toHaveValue('نحتاج إلى منصة رقمية لإدارة طلبات العملاء.');
});

test('Arabic language switching preserves contact preselection on desktop and mobile', async ({ page, isMobile }) => {
  await page.goto('/ar/contact?projectType=ecommerce&engagement=product', { waitUntil: 'domcontentloaded' });

  if (isMobile) {
    const menuButton = page.getByRole('button', { name: 'القائمة' });
    await expect(menuButton).toBeInViewport();
    await menuButton.click();
    await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'English' }).click();
  } else {
    await page.getByRole('navigation', { name: 'اللغة' }).getByRole('link', { name: 'EN' }).click();
  }

  await page.waitForURL((url) =>
    url.pathname === '/en/contact' &&
    url.searchParams.get('projectType') === 'ecommerce' &&
    url.searchParams.get('engagement') === 'product'
  );
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});

test('Arabic skip link stays within the viewport while hidden and when focused', async ({ page }) => {
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });
  const skipLink = page.locator('.skip-link');
  const initial = await skipLink.boundingBox();
  expect(initial).not.toBeNull();
  expect(initial!.x).toBeGreaterThanOrEqual(0);
  expect(initial!.x + initial!.width).toBeLessThanOrEqual(await page.evaluate(() => document.documentElement.clientWidth));

  await skipLink.focus();
  await expect(skipLink).toBeInViewport();
});
