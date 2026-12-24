import { expect, test } from '@playwright/test';

test('contact page heading and introduction are present in the initial server HTML', async ({ request }) => {
  for (const locale of ['en', 'fr', 'ar'] as const) {
    const response = await request.get(`/${locale}/contact`);
    expect(response.ok()).toBeTruthy();

    const html = await response.text();
    expect(html.match(/<h1\b/g) ?? []).toHaveLength(1);
    const loadingLabel =
      locale === 'fr'
        ? 'Chargement du formulaire de contact'
        : locale === 'ar'
          ? 'جارٍ تحميل نموذج التواصل'
          : 'Loading contact form';
    expect(html).toContain(loadingLabel);
  }
});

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

test('footer language selector is LTR and preserves query and hash on locale switch', async ({ page }) => {
  await page.goto('/en/contact?projectType=automation&engagement=undecided#contact', { waitUntil: 'domcontentloaded' });
  const languageNav = page.locator('footer nav[dir="ltr"]');
  await expect(languageNav).toBeVisible();
  await expect(languageNav.locator('a[lang="en"]')).toHaveAttribute('aria-current', 'page');

  await languageNav.locator('a[lang="fr"]').click();
  await expect(page).toHaveURL(/\/fr\/contact\?projectType=automation&engagement=undecided#contact$/);
  await expect(page.locator('footer nav[dir="ltr"] a[lang="fr"]')).toHaveAttribute('aria-current', 'page');
});

test('standalone case studies link back to the Work index and Contact route', async ({ page }) => {
  for (const locale of ['en', 'fr', 'ar'] as const) {
    await page.goto(`/${locale}/work/radia-store`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator(`a[href="/${locale}/work"]`).first()).toBeVisible();
    await expect(page.locator(`a[href="/${locale}/contact"]`)).toBeVisible();
    await expect(page.locator('nav[aria-label]')).toHaveCount(2);
  }
});

test('muted and copper text meet WCAG AA on raised surfaces and solid CTA gradient', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const measured = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const hex = (value: string) => {
      const clean = value.trim().replace('#', '');
      return [0, 2, 4].map((offset) => parseInt(clean.slice(offset, offset + 2), 16));
    };
    const linear = (value: number) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    };
    const luminance = (rgb: number[]) =>
      rgb.map(linear).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
    const contrast = (a: number[], b: number[]) => {
      const first = luminance(a);
      const second = luminance(b);
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    };
    const raised = hex(root.getPropertyValue('--raise'));
    const grayOnRaised = contrast(hex(root.getPropertyValue('--gray')), raised);
    const copperOnRaised = contrast(hex(root.getPropertyValue('--copper')), raised);
    const button = document.querySelector<HTMLElement>('.k-btn-solid');
    const gradient = button ? getComputedStyle(button).backgroundImage : '';
    const stops = Array.from(gradient.matchAll(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g), (match) =>
      [Number(match[1]), Number(match[2]), Number(match[3])]
    );
    const buttonText = hex(root.getPropertyValue('--black'));
    return {
      grayOnRaised,
      copperOnRaised,
      gradientStopCount: stops.length,
      minimumButtonTextContrast: Math.min(...stops.map((stop) => contrast(buttonText, stop))),
    };
  });

  expect(measured.grayOnRaised).toBeGreaterThanOrEqual(4.5);
  expect(measured.copperOnRaised).toBeGreaterThanOrEqual(4.5);
  expect(measured.gradientStopCount).toBeGreaterThanOrEqual(3);
  expect(measured.minimumButtonTextContrast).toBeGreaterThanOrEqual(4.5);
});

test('WebGL canvas reinitializes after its context is restored', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const canvas = page.locator('#gl');
  await expect(canvas).toHaveClass(/on/);

  const canLoseContext = await canvas.evaluate((element) => {
    const gl = (element as HTMLCanvasElement).getContext('webgl');
    return Boolean(gl?.getExtension('WEBGL_lose_context'));
  });
  test.skip(!canLoseContext, 'This browser does not expose WEBGL_lose_context.');

  await canvas.evaluate((element) => {
    const gl = (element as HTMLCanvasElement).getContext('webgl');
    const extension = gl?.getExtension('WEBGL_lose_context');
    if (!extension) throw new Error('WEBGL_lose_context unexpectedly unavailable.');
    extension.loseContext();
    window.setTimeout(() => extension.restoreContext(), 120);
  });

  await expect(canvas).not.toHaveClass(/on/);
  await expect(canvas).toHaveClass(/on/, { timeout: 10_000 });
});

test('Arabic legal and privacy notices isolate inline Latin studio and provider names', async ({ page }) => {
  await page.goto('/ar/legal', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#main bdi[dir="ltr"]').filter({ hasText: 'KERYTH LABS' }).first()).toBeVisible();

  await page.goto('/ar/privacy', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#main bdi[dir="ltr"]').filter({ hasText: 'KERYTH LABS' }).first()).toBeVisible();
  await expect(page.locator('#main bdi[dir="ltr"]').filter({ hasText: 'Resend' }).first()).toBeVisible();
});

test('Arabic mixed-script content isolates Latin names, technologies, and prices', async ({ page }) => {
  await page.goto('/ar', { waitUntil: 'domcontentloaded' });

  const about = page.locator('#about');
  await expect(about.locator('bdi[dir="ltr"]').filter({ hasText: 'KERYTH LABS' }).first()).toBeVisible();

  const work = page.locator('#work');
  await expect(work.locator('small bdi[dir="ltr"]').filter({ hasText: 'Radia Store' })).toBeVisible();
  await expect(work.locator('h3 bdi[dir="ltr"]').filter({ hasText: 'RADIA STORE' })).toBeVisible();

  const engagement = page.locator('#engagement');
  await expect(engagement.locator('bdi[dir="ltr"]').filter({ hasText: /^5,000\sDZD$/ })).toBeVisible();

  const faq = page.locator('#faq');
  await faq.getByRole('button', { name: /التقنيات/ }).click();
  await expect(faq.locator('[role="region"] bdi[dir="ltr"]').filter({ hasText: 'TypeScript' })).toBeVisible();
});

test('primary navigation opens standalone pages and language switching preserves the page', async ({ page, isMobile }) => {
  test.setTimeout(45_000);
  await page.setViewportSize(isMobile ? { width: 390, height: 844 } : { width: 1440, height: 900 });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  if (isMobile) {
    const menuButton = page.getByRole('button', { name: 'Menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    const workLink = page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Work' });
    await expect(workLink).toHaveAttribute('href', '/en/work');
    await workLink.click();
  } else {
    const workLink = page.locator('#nav nav[aria-label="Main navigation"]').getByRole('link', { name: 'Work' });
    await expect(workLink).toBeVisible();
    await expect(workLink).toHaveAttribute('href', '/en/work');
    await workLink.click();
  }

  await page.waitForURL((url) => url.pathname === '/en/work', { timeout: 20_000 });
  await expect(page.locator('main h1')).toContainText('Selected');

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    const frenchLink = page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Français' });
    await expect(frenchLink).toHaveAttribute('href', '/fr/work');
    await frenchLink.click();
  } else {
    const frenchLink = page.locator('#nav').getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'FR' });
    await expect(frenchLink).toHaveAttribute('href', '/fr/work');
    await frenchLink.click();
  }

  await page.waitForURL((url) => url.pathname === '/fr/work', { timeout: 20_000 });
  await expect(page.locator('main h1')).toBeVisible();
});



test('language switching preserves preselected contact query parameters', async ({ page, isMobile }) => {
  await page.goto('/en/contact?projectType=ecommerce&engagement=product', { waitUntil: 'domcontentloaded' });

  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Français' }).click();
  } else {
    await page.locator('#nav').getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'FR' }).click();
  }

  await page.waitForURL((url) =>
    url.pathname === '/fr/contact' &&
    url.searchParams.get('projectType') === 'ecommerce' &&
    url.searchParams.get('engagement') === 'product'
  );
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});

test('language switching preserves homepage section anchors', async ({ page, isMobile }) => {
  test.setTimeout(60_000);
  await page.goto('/en#contact', { waitUntil: 'domcontentloaded' });

  // The site hides the floating header while scrolling down. Return to its visible
  // position before switching language; the hash itself remains part of the URL.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

  if (isMobile) {
    const menuButton = page.locator('#nav .mobile-menu-trigger');
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Français' }).click();
  } else {
    await page.locator('#nav nav[aria-label="Language"]').getByRole('link', { name: 'FR' }).click();
  }

  await page.waitForURL(
    (url) => url.pathname === '/fr' && url.hash === '#contact',
    { timeout: 20_000 }
  );
  await expect(page.locator('#contact')).toBeVisible();
});

test('service selection preselects the enquiry on the standalone contact page', async ({ page }) => {
  await page.goto('/en/services', { waitUntil: 'domcontentloaded' });
  // The service rows use a client-side router handler. Wait for the service page's
  // client interaction layer to finish hydration before clicking server-rendered UI.
  await expect(page.getByTestId('services-page-ready')).toHaveAttribute('data-ready', 'true');
  const ecommerceService = page.locator('#services .svc-row').filter({
    hasText: 'E-commerce development',
  });
  await expect(ecommerceService).toBeVisible();
  await ecommerceService.click();
  await expect(page).toHaveURL(/\/en\/contact\?projectType=ecommerce$/);
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
});


test('pricing ecommerce CTA preselects the enquiry type', async ({ page }) => {
  await page.goto('/fr/pricing', { waitUntil: 'domcontentloaded' });
  await page.getByTestId('ecommerce-offer').getByRole('button', { name: 'Parlons de votre boutique' }).click();
  await expect(page).toHaveURL(/\/fr\/contact\?projectType=ecommerce$/);
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
});

test('work index exposes one case-study link and one live project link per card', async ({ page }) => {
  // This test checks link semantics, not entrance-animation geometry.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/work', { waitUntil: 'networkidle' });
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

  for (let index = 0; index < await cards.count(); index += 1) {
    const card = cards.nth(index);
    await expect(card.locator('[data-testid="case-study-link"]')).toHaveCount(1);
    await expect(card.locator('[data-testid="case-study-link"]')).toContainText(/\S/);
    await expect(card.locator('a[target="_blank"]')).toHaveCount(1);
    await expect(card.locator('a')).toHaveCount(2);
  }
});


test('desktop hero actions align directly beneath the supporting copy', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const copy = page.getByTestId('hero-support-copy');
  const actions = page.getByTestId('hero-actions');
  await expect(copy).toHaveCSS('opacity', '1');
  await expect(actions).toHaveCSS('opacity', '1');
  const copyBox = await copy.boundingBox();
  const actionsBox = await actions.boundingBox();
  expect(copyBox).not.toBeNull();
  expect(actionsBox).not.toBeNull();
  expect(Math.abs(actionsBox!.x - copyBox!.x)).toBeLessThan(2);
  expect(actionsBox!.y).toBeGreaterThanOrEqual(copyBox!.y + copyBox!.height - 1);
});

test('muted text token meets WCAG AA contrast against the obsidian page surface', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const contrast = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const foreground = styles.getPropertyValue('--dim').trim();
    const background = styles.getPropertyValue('--obsidian').trim();
    const channels = (value: string) => {
      const hex = value.replace('#', '');
      return [0, 2, 4].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
    };
    const luminance = (value: string) => {
      const [red, green, blue] = channels(value).map((channel) =>
        channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      );
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);
});

test('keyboard focus has a visible copper outline', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  await page.keyboard.press('Tab');
  const skipLink = page.locator('.skip-link');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS('outline-style', 'solid');
});

test('reduced-motion preference disables smooth document scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('sitemap and robots expose the localized routes and production canonical host', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const sitemapResponse = await page.request.get('/sitemap.xml');
  expect(sitemapResponse.status()).toBe(200);
  const sitemapXml = await sitemapResponse.text();
  for (const route of [
    '/en/work',
    '/fr/work',
    '/en/services',
    '/fr/services',
    '/en/pricing',
    '/fr/pricing',
    '/en/about',
    '/fr/about',
    '/en/contact',
    '/fr/contact',
    '/en/work/radia-store',
    '/fr/work/radia-store',
    '/en/work/abc-store',
    '/fr/work/abc-store',
    '/en/work/dzwire-news',
    '/fr/work/dzwire-news',
    '/en/work/cryptobrainnews',
    '/fr/work/cryptobrainnews',
  ]) {
    expect(sitemapXml).toContain(`https://keryth-labs-website.vercel.app${route}`);
  }

  expect(sitemapXml).toContain('hreflang="x-default"');
  expect(sitemapXml).toContain('https://keryth-labs-website.vercel.app/en/work');

  const robotsResponse = await page.request.get('/robots.txt');
  expect(robotsResponse.status()).toBe(200);
  const robotsText = await robotsResponse.text();
  expect(robotsText).toContain('Sitemap: https://keryth-labs-website.vercel.app/sitemap.xml');
});


test('localized routes publish localized social metadata, canonicals and x-default alternates', async ({ page }) => {
  await page.goto('/ar/pricing', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/ar/pricing'
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'الأسعار والباقات — KERYTH LABS'
  );
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    'الأسعار والباقات — KERYTH LABS'
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'ar_DZ');
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/en/pricing'
  );

  await page.goto('/fr/work', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Réalisations — KERYTH LABS'
  );
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    'Réalisations — KERYTH LABS'
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/en/work'
  );

  await page.goto('/ar/work/abc-store', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'ABC STORE — KERYTH LABS'
  );
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    'ABC STORE — KERYTH LABS'
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'ar_DZ');
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/en/work/abc-store'
  );

  await page.goto('/fr/legal', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://keryth-labs-website.vercel.app/en/legal'
  );
});


test('homepage publishes the generated KERYTH LABS social-card image', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /opengraph-image/);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', /opengraph-image/);
});

test('custom engineering enquiries default to undecided while explicit engagement queries are preserved', async ({ page }) => {
  const projectTypes = ['custom-software', 'ai-engineering', 'automation', 'digital-product'];

  for (const projectType of projectTypes) {
    await page.goto(`/en/contact?projectType=${projectType}`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#enquiry-project-type')).toHaveValue(projectType);
    await expect(page.locator('#enquiry-engagement')).toHaveValue('undecided');
  }

  await page.goto('/en/contact?projectType=custom-software&engagement=product', {
    waitUntil: 'domcontentloaded',
  });
  await expect(page.locator('#enquiry-project-type')).toHaveValue('custom-software');
  await expect(page.locator('#enquiry-engagement')).toHaveValue('product');
});
