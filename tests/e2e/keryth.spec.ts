import { expect, test } from '@playwright/test';
import { request as nodeHttpRequest } from 'node:http';

test('English landing page renders and exposes primary sections', async ({ page }) => {
  await page.goto('/en');
  await expect(page).toHaveTitle(/KERYTH LABS/i);
  await expect(page.locator('#work')).toBeAttached();
  await expect(page.locator('#services')).toBeAttached();
  await expect(page.locator('#engagement')).toBeVisible();
  await expect(page.locator('#contact')).toBeAttached();
});

test('applies the KERYTH LABS warm industrial palette tokens', async ({ page }) => {
  await page.goto('/en');
  const palette = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return {
      obsidian: styles.getPropertyValue('--obsidian').trim().toLowerCase(),
      limestone: styles.getPropertyValue('--limestone').trim().toLowerCase(),
      copper: styles.getPropertyValue('--copper').trim().toLowerCase(),
      slate: styles.getPropertyValue('--slate').trim().toLowerCase(),
      serif: styles.getPropertyValue('--font-serif').trim(),
      sans: styles.getPropertyValue('--font-sans').trim(),
      mono: styles.getPropertyValue('--font-mono').trim(),
      legacyBlue: styles.getPropertyValue('--blue').trim(),
    };
  });

  expect(palette).toMatchObject({
    obsidian: '#17191d',
    limestone: '#eeece5',
    copper: '#c77c53',
    slate: '#858a8e',
    serif: '"Bodoni Moda Variable"',
    sans: '"Plus Jakarta Sans Variable"',
    mono: '"JetBrains Mono Variable"',
    legacyBlue: '',
  });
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
  await expect(page.locator('#enquiry-name')).toBeFocused();

  await page.locator('#enquiry-name').fill('Test Client');
  await form.getByRole('button', { name: 'Prepare project brief' }).click();
  await expect(page.locator('#enquiry-email')).toBeFocused();

  await page.locator('#enquiry-email').fill('client@example.com');
  await form.getByRole('button', { name: 'Prepare project brief' }).click();
  await expect(page.locator('#enquiry-message')).toBeFocused();
  await page.locator('#enquiry-company').fill('Example Ltd');
  await page.locator('#enquiry-message').fill('We need a responsive business website with a clear service catalogue.');
  await form.getByRole('button', { name: 'Prepare project brief' }).click();
  await expect(page.locator('#enquiry-consent')).toBeFocused();
  await page.locator('#enquiry-consent').check();
  await form.getByRole('button', { name: 'Prepare project brief' }).click();

  // The FAQ also uses role="region"; scope the assertion to the enquiry panel.
  const result = page.locator('#contact [aria-live="polite"]');
  await expect(result.getByRole('heading', { name: 'Your project brief is ready' })).toBeVisible();
  await expect(result.locator('pre')).toContainText('Test Client');
  await expect(result.locator('pre')).toContainText('client@example.com');
  await expect(result.locator('pre')).toContainText('Example Ltd');
  await expect(result.locator('pre')).toContainText('We need a responsive business website');
  let submittedPayload: Record<string, unknown> | undefined;
  await page.route('**/api/contact', async (route) => {
    submittedPayload = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });
  await result.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(result.getByRole('status')).toContainText('submitted successfully');
  await expect(result.getByRole('button', { name: 'Send enquiry' })).toHaveCount(0);
  expect(submittedPayload).toMatchObject({
    name: 'Test Client',
    email: 'client@example.com',
    company: 'Example Ltd',
    projectType: 'custom-software',
    consent: true,
    lang: 'en',
  });
});


test('mobile prepared enquiry brief clears the fixed navigation', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The fixed mobile navigation overlap is specific to the mobile layout.');
  await page.goto('/en');
  await page.locator('#contact').scrollIntoViewIfNeeded();

  await page.locator('#enquiry-name').fill('Mobile QA Client');
  await page.locator('#enquiry-email').fill('mobile@example.test');
  await page.locator('#enquiry-message').fill(
    'We need a mobile-friendly studio website and enquiry workflow.'
  );
  await page.locator('#enquiry-consent').check();
  await page.locator('#contact form').getByRole('button', { name: 'Prepare project brief' }).click();

  const brief = page.locator('#contact-brief');
  const heading = brief.getByRole('heading', { name: 'Your project brief is ready' });
  await expect(heading).toBeVisible();

  await expect.poll(async () => {
    const box = await heading.boundingBox();
    return box?.y ?? -1;
  }).toBeGreaterThan(80);
});

test('contact section and footer expose environment-configured contact channels', async ({ page }) => {
  await page.goto('/en');
  await expect(
    page.locator('#contact').getByRole('link', { name: /studio@example.test/ })
  ).toHaveAttribute('href', 'mailto:studio@example.test');
  await expect(
    page.locator('#contact').getByRole('link', { name: '+213555123456' })
  ).toHaveAttribute('href', 'https://wa.me/213555123456');
  await expect(
    page.locator('footer').getByRole('link', { name: 'studio@example.test' })
  ).toHaveAttribute('href', 'mailto:studio@example.test');
  await expect(
    page.locator('footer').getByRole('link', { name: '+213555123456' })
  ).toHaveAttribute('href', 'https://wa.me/213555123456');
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

test('tablet hero keeps the featured build after the headline and actions', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Tablet layout is tested in the desktop browser context.');
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto('/en');

  const headingBox = await page.locator('#top h1').boundingBox();
  const actionsBox = await page.getByTestId('hero-actions').boundingBox();
  const featured = page.getByTestId('featured-build-mobile');
  const featuredBox = await featured.boundingBox();

  await expect(featured).toBeVisible();
  if (!headingBox || !actionsBox || !featuredBox) {
    throw new Error('Expected tablet hero elements to have visible layout boxes.');
  }
  expect(actionsBox.y).toBeGreaterThan(headingBox.y + headingBox.height - 1);
  expect(featuredBox.y).toBeGreaterThan(actionsBox.y + actionsBox.height - 1);
});

test('Process steps become visible after direct anchor navigation and scrolling', async ({ page }) => {
  await page.goto('/en#process');
  const steps = page.locator('#process article');
  await expect(steps).toHaveCount(4);

  for (let index = 0; index < await steps.count(); index += 1) {
    const step = steps.nth(index);
    await step.scrollIntoViewIfNeeded();
    await expect(step).toHaveCSS('opacity', '1');
  }
});

test('featured project subtitle fits on narrow mobile in both locales', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Narrow mobile truncation is tested in the mobile browser context.');

  for (const locale of ['en', 'fr'] as const) {
    await page.goto(`/${locale}`);
    const subtitle = page.getByTestId('featured-build-mobile').getByTestId('featured-build-subtitle');
    await expect(subtitle).toBeVisible();
    const dimensions = await subtitle.evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));
    expect(
      dimensions.scrollWidth,
      `Featured project subtitle is clipped in /${locale} at the mobile viewport.`
    ).toBeLessThanOrEqual(dimensions.clientWidth);
  }
});

test('mobile navigation opens, navigates to contact, and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile navigation behavior is only applicable at mobile viewport.');
  await page.goto('/en');
  const menuButton = page.getByRole('button', { name: 'Menu' });
  await menuButton.click();
  await expect(page.locator('#mobile-menu-drawer')).toHaveClass(/open/);
  await page.locator('#mobile-menu-drawer').getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  await expect(page.locator('#contact form')).toBeVisible();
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


test('contact API rate limit allows four attempts and rejects the fifth for one client', async ({ request }, testInfo) => {
  const identity = `${testInfo.project.name}:${testInfo.testId}:${testInfo.retry}:${testInfo.workerIndex}`;
  const hash = [...identity].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
  const ip = `198.51.100.${1 + (hash % 254)}`;
  const payload = {
    name: 'Test Client',
    email: 'client@example.com',
    company: '',
    projectType: 'invalid-project-type',
    engagementModel: 'invalid-model',
    message: 'This request is deliberately invalid and must not send an email.',
    consent: true,
    lang: 'en',
  };

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const response = await request.post('/api/contact', {
      headers: { 'x-real-ip': ip },
      data: payload,
    });
    expect(response.status()).toBe(400);
    await expect(response.json()).resolves.toMatchObject({ code: 'invalid_enquiry' });
  }

  const limited = await request.post('/api/contact', {
    headers: { 'x-real-ip': ip },
    data: payload,
  });
  expect(limited.status()).toBe(429);
  await expect(limited.json()).resolves.toMatchObject({ code: 'rate_limited' });
});

test('site responses include baseline security headers', async ({ request }) => {
  const response = await request.get('/en');
  expect(response.ok()).toBe(true);
  expect(response.headers()).toMatchObject({
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin',
    'x-frame-options': 'DENY',
    'permissions-policy': 'camera=(), microphone=(), geolocation=()',
  });
});

test('contact API rejects invalid project and engagement values', async ({ request }) => {
  const response = await request.post('/api/contact', {
    headers: { 'x-real-ip': '198.51.100.10' },
    data: {
      name: 'Test Client',
      email: 'client@example.com',
      company: '',
      projectType: 'not-a-real-project-type',
      engagementModel: 'invalid-model',
      message: 'We need a responsive business website with a clear service catalogue.',
      consent: true,
      lang: 'en',
    },
  });
  expect(response.status()).toBe(400);
  await expect(response.json()).resolves.toMatchObject({ code: 'invalid_enquiry' });
});

test('contact API rejects a non-object JSON payload without throwing', async ({ request }) => {
  const response = await request.post('/api/contact', {
    data: 'null',
    headers: {
      'content-type': 'application/json',
      'x-real-ip': '198.51.100.11',
    },
  });

  expect(response.status()).toBe(400);
  await expect(response.json()).resolves.toMatchObject({ code: 'invalid_payload' });
});

test('contact API reports missing Resend configuration rather than claiming delivery', async ({ request }) => {
  const response = await request.post('/api/contact', {
    headers: { 'x-real-ip': '198.51.100.12' },
    data: {
      name: 'Test Client',
      email: 'client@example.com',
      company: 'Example Ltd',
      projectType: 'custom-software',
      engagementModel: 'focused',
      message: 'We need a responsive business website with a clear service catalogue.',
      consent: true,
      lang: 'en',
    },
  });
  expect(response.status()).toBe(503);
  await expect(response.json()).resolves.toMatchObject({ code: 'email_not_configured' });
});

test('e-commerce has a dedicated offer and preselects the enquiry type', async ({ page }) => {
  await page.goto('/en');
  const pricing = page.locator('#engagement');
  const offer = page.getByTestId('ecommerce-offer');

  await expect(offer).toContainText('Quoted from 150,000 DZD');
  await pricing.getByRole('button', { name: 'International · USD' }).click();
  await expect(offer).toContainText('Quoted from $1,200');
  await offer.getByRole('button', { name: 'Discuss your store' }).click();
  await expect(page.locator('#enquiry-project-type')).toHaveValue('ecommerce');
  await expect(page.locator('#engagement')).toBeVisible();
});

test('Services heading follows the shared editorial rail while mobile rows retain their arrow affordance', async ({ page, isMobile }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const labelBox = await page.locator('#services .sec-head-label').boundingBox();
  const servicesBox = await page.locator('#services .sec-head .h-sec').boundingBox();
  const processBox = await page.locator('#process .sec-head .h-sec').boundingBox();
  const faqBox = await page.locator('#faq .sec-head .h-sec').boundingBox();
  const firstService = page.locator('#services .svc-row').first();
  const arrow = firstService.locator('span[aria-hidden="true"]');

  if (!labelBox || !servicesBox || !processBox || !faqBox) {
    throw new Error('Services, Process, FAQ and label headings must have measurable bounds.');
  }
  if (isMobile) {
    expect(Math.abs(labelBox.x - servicesBox.x)).toBeLessThanOrEqual(1);
  } else {
    expect(Math.abs(servicesBox.x - processBox.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(servicesBox.x - faqBox.x)).toBeLessThanOrEqual(1);
    expect(servicesBox.x).toBeGreaterThan(labelBox.x + 24);
  }
  await expect(arrow).toBeVisible();
  if (isMobile) await expect(arrow).toHaveCSS('position', 'absolute');
  await firstService.click();
  await expect(page.locator('#enquiry-project-type')).toHaveValue('custom-software');
});

test('selected work category cards jump to the matching case studies', async ({ page }) => {
  await page.goto('/en');
  const clientProjects = page.locator('#work').getByRole('link').first();
  const independentProjects = page.locator('#work').getByRole('link').nth(1);

  await expect(clientProjects).toHaveAttribute('href', '#project-01');
  await expect(independentProjects).toHaveAttribute('href', '#project-03');
  await clientProjects.click();
  await expect(page).toHaveURL(/#project-01$/);
  await expect(page.locator('#project-01')).toBeVisible();
});

test('project cards expose one case-study link and one live-project action per card', async ({ page }) => {
  test.setTimeout(90_000);
  const slugs = ['radia-store', 'abc-store', 'dzwire-news', 'cryptobrainnews'];
  const liveUrls = [
    'https://radia-store.vercel.app/',
    'https://abc-store-seven.vercel.app/',
    'https://dzwire-news.vercel.app/',
    'https://cryptobrainnews.vercel.app/',
  ];

  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const locale of ['en', 'fr', 'ar'] as const) {
    await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });
    const cards = page.locator('#work article[id^="project-"]');
    await expect(cards).toHaveCount(4);

    for (let index = 0; index < slugs.length; index += 1) {
      const card = cards.nth(index);
      const caseStudyLink = card.locator('[data-testid="case-study-link"]');
      const liveProjectLink = card.locator('a[target="_blank"]');

      await expect(caseStudyLink).toHaveCount(1);
      await expect(caseStudyLink).toHaveAttribute('href', `/${locale}/work/${slugs[index]}`);
      await expect(liveProjectLink).toHaveCount(1);
      await expect(liveProjectLink).toHaveAttribute('href', liveUrls[index]);
      await expect(card.locator('a')).toHaveCount(2);
    }
  }
});

test('touch layouts do not retain hover-only service styling after a tap', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Touch hover behavior is only relevant to the mobile project.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  const fineHover = await page.evaluate(() =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
  expect(fineHover).toBe(false);

  const firstService = page.locator('#services .svc-row').first();
  const readStyles = () =>
    firstService.evaluate((element) => {
      const arrow = element.querySelector<HTMLElement>('.svc-row-arrow');
      return {
        color: getComputedStyle(element).color,
        sweep: getComputedStyle(element, '::before').transform,
        arrowColor: arrow ? getComputedStyle(arrow).color : null,
        arrowTransform: arrow ? getComputedStyle(arrow).transform : null,
      };
    });

  const beforeTap = await readStyles();
  await firstService.tap();
  await expect.poll(readStyles).toEqual(beforeTap);
});

// The PR merge-ref run exercises these routes together with the latest main (Phase 1) changes.
test('all project case-study routes render localized project details', async ({ page }) => {
  const cases = [
    { slug: 'radia-store', title: 'RADIA STORE', url: 'https://radia-store.vercel.app/', enCta: 'Visit live site', frCta: 'Visiter le site' },
    { slug: 'abc-store', title: 'ABC STORE', url: 'https://abc-store-seven.vercel.app/', enCta: 'Visit live site', frCta: 'Visiter le site' },
    { slug: 'dzwire-news', title: 'DZWIRE NEWS', url: 'https://dzwire-news.vercel.app/', enCta: 'Visit live product', frCta: 'Voir le produit' },
    { slug: 'cryptobrainnews', title: 'CRYPTOBRAINNEWS', url: 'https://cryptobrainnews.vercel.app/', enCta: 'View prototype', frCta: 'Voir le prototype' },
  ];

  for (const locale of ['en', 'fr'] as const) {
    for (const project of cases) {
      await page.goto(`/${locale}/work/${project.slug}`);
      await expect(page.getByRole('heading', { level: 1, name: project.title })).toBeVisible();
      await expect(page.locator('main img')).toBeVisible();
      await expect(
        page.getByRole('link', { name: locale === 'fr' ? project.frCta : project.enCta, exact: true })
      ).toHaveAttribute('href', project.url);
    }
  }
});



test('ABC Store and DzWire screenshots preserve their full desktop and mobile captures', async ({ page, isMobile }) => {
  const viewport = isMobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
  await page.setViewportSize(viewport);

  const projects = [
    { num: '02', slug: 'abc-store' },
    { num: '03', slug: 'dzwire-news' },
  ];

  for (const project of projects) {
    await page.goto('/en', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(`#project-${project.num} [data-testid="project-media-image"]`)).toHaveCSS('object-fit', 'contain');

    await page.goto('/en/work', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(`#project-${project.num} [data-testid="project-media-image"]`)).toHaveCSS('object-fit', 'contain');

    await page.goto(`/en/work/${project.slug}`, { waitUntil: 'domcontentloaded' });
    await expect(page.getByTestId('case-study-media-image')).toHaveCSS('object-fit', 'contain');
  }
});

test('case studies show distinct engineering workflows and verified technologies in both locales', async ({ page }) => {
  const expected = [
    { slug: 'radia-store', enTechnology: 'Chargily Pay', frTechnology: 'Chargily Pay' },
    { slug: 'abc-store', enTechnology: 'Resend', frTechnology: 'Resend' },
    { slug: 'dzwire-news', enTechnology: 'Sanity', frTechnology: 'Sanity' },
    { slug: 'cryptobrainnews', enTechnology: 'Groq AI SDK', frTechnology: 'Groq AI SDK' },
  ];

  for (const locale of ['en', 'fr'] as const) {
    for (const project of expected) {
      await page.goto(`/${locale}/work/${project.slug}`, { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', {
        name: locale === 'en' ? 'Architecture and workflows' : 'Architecture et flux',
      })).toBeVisible();
      await expect(page.getByText(locale === 'en' ? project.enTechnology : project.frTechnology, { exact: true })).toBeVisible();
      await expect(page.locator('main article ul').first()).toBeVisible();
    }
  }
});

test('desktop process rail aligns to four columns while mobile process cards stack cleanly', async ({ page, isMobile }) => {
  await page.goto('/en#process', { waitUntil: 'domcontentloaded' });
  const track = page.getByTestId('process-progress-track');
  const steps = page.getByTestId('process-step');
  const viewportWidth = await page.evaluate(() => window.innerWidth);
  await expect(steps).toHaveCount(4);
  for (let index = 0; index < await steps.count(); index += 1) {
    await expect(steps.nth(index)).toHaveCSS('opacity', '1');
  }

  if (viewportWidth < 1024) {
    await expect(track).toBeHidden();
    const columnCount = await steps.first().evaluate((element) => {
      const grid = element.parentElement;
      return grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0;
    });
    expect(columnCount).toBe(viewportWidth < 768 ? 1 : 2);
    return;
  }

  await expect(track).toBeVisible();
  const markers = track.getByTestId('process-step-marker');
  await expect(markers).toHaveCount(4);

  const trackBox = await track.boundingBox();
  const centers = await markers.evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect();
      return box.left + box.width / 2;
    })
  );
  if (!trackBox) throw new Error('Desktop process progress track must be measurable.');
  for (let index = 0; index < 4; index += 1) {
    const expected = trackBox.x + (trackBox.width * (index + 0.5)) / 4;
    expect(Math.abs(centers[index] - expected)).toBeLessThanOrEqual(2);
  }
});

test('tablet process cards use two columns without a four-marker progress rail', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The tablet breakpoint is covered by the desktop browser project.');
  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto('/en#process', { waitUntil: 'domcontentloaded' });

  const track = page.getByTestId('process-progress-track');
  const steps = page.getByTestId('process-step');
  await expect(track).toBeHidden();
  await expect(steps).toHaveCount(4);

  const columnCount = await steps.first().evaluate((element) => {
    const grid = element.parentElement;
    return grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0;
  });
  expect(columnCount).toBe(2);

// The computed two-column grid is the responsive layout contract; avoid measuring in-flight Motion transforms.
});



test('desktop Hero keeps its copy and actions together without colliding with the 3D artwork', async ({ page, isMobile }) => {
  test.skip(isMobile, 'This geometry regression targets desktop and laptop breakpoints.');
  test.setTimeout(60_000);

  for (const locale of ['en', 'fr'] as const) {
    for (const width of [1024, 1280] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });
      const heading = page.locator('#top h1');
      const copy = page.getByTestId('hero-support-copy');
      const actions = page.getByTestId('hero-actions');
      await expect(heading).toBeVisible();
      await expect(copy).toBeVisible();
      await expect(actions).toBeVisible();

      const headingBox = await heading.boundingBox();
      const copyBox = await copy.boundingBox();
      const actionsBox = await actions.boundingBox();
      if (!headingBox || !copyBox || !actionsBox) {
        throw new Error('Hero heading, supporting copy and actions must have measurable bounds.');
      }

      expect(headingBox.x + headingBox.width).toBeLessThanOrEqual(width / 2 + 1);
      expect(Math.abs(actionsBox.x - copyBox.x)).toBeLessThanOrEqual(2);
      expect(actionsBox.y).toBeGreaterThanOrEqual(copyBox.y + copyBox.height + 8);
    }
  }
});

test('scrolled navigation backdrop covers the full header width', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => window.scrollTo({ top: 80, behavior: 'instant' }));

  const nav = page.locator('#nav');
  await expect(nav).toHaveClass(/scrolled/);
  const backdrop = await nav.evaluate((element) => {
    const style = getComputedStyle(element, '::before');
    return { top: style.top, bottom: style.bottom, left: style.left, right: style.right };
  });
  expect(backdrop).toMatchObject({ top: '0px', bottom: '0px', left: '0px', right: '0px' });
});

test('About section presents a localized and evidence-based engineering toolkit', async ({ page }) => {
  for (const locale of ['en', 'fr'] as const) {
    await page.goto(`/${locale}`, { waitUntil: 'domcontentloaded' });
    const toolkit = page.getByTestId('engineering-toolkit');
    await expect(toolkit).toBeVisible();
    await expect(toolkit).toContainText('TypeScript · React · Next.js · Node.js');
    await expect(toolkit).toContainText(locale === 'fr' ? 'Environnement technique' : 'Engineering toolkit');
  }
});

test('French contact details and service pricing remain consistently localized', async ({ page }) => {
  await page.goto('/fr/contact', { waitUntil: 'domcontentloaded' });
  const contact = page.locator('#contact');
  await expect(contact).toContainText('Algérie · clientèle locale et internationale');
  await expect(contact).toContainText('Français · Anglais');
  await expect(contact).not.toContainText('English');
  await expect(contact).not.toContainText('Local & international');

  await page.goto('/fr/pricing', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#engagement')).toContainText('À partir de 180 000 DZD');
  await expect(page.locator('#engagement')).toContainText('Sur devis, à partir de 150 000 DZD');
});

test('e-commerce price keeps balanced card padding at narrow mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/fr', { waitUntil: 'domcontentloaded' });

  const offer = page.getByTestId('ecommerce-offer');
  const price = offer.getByTestId('ecommerce-offer-price');
  const offerBox = await offer.boundingBox();
  const priceBox = await price.boundingBox();
  if (!offerBox || !priceBox) throw new Error('E-commerce offer and price must be measurable.');
  expect(priceBox.x - offerBox.x).toBeGreaterThanOrEqual(18);
  expect(offerBox.x + offerBox.width - priceBox.x - priceBox.width).toBeGreaterThanOrEqual(18);
  await expect(price).toHaveCSS('font-size', '22px');
});

test('muted copy, form fields and footer wordmark meet contrast targets', async ({ page }) => {
  await page.goto('/en/contact', { waitUntil: 'domcontentloaded' });
  // Contact is rendered behind Suspense for static routing; wait for the real form before measuring.
  await expect(page.locator('#enquiry-name')).toBeVisible();
  // Contact is rendered behind Suspense for static routing; wait for the real form before measuring.
  await expect(page.locator('#enquiry-name')).toBeVisible();
  // Contact is rendered behind Suspense for static routing; wait for the real form before measuring.
  await expect(page.locator('#enquiry-name')).toBeVisible();
  // Contact is rendered behind Suspense for static routing; wait for the real form before measuring.
  await expect(page.locator('#enquiry-name')).toBeVisible();
  const measured = await page.evaluate(() => {
    const parse = (value: string) => {
      // Chromium can serialize computed colors as color(srgb ...), where
      // channel values are normalized floats rather than 0–255 integers.
      const srgb = value.match(
        /color\(\s*srgb\s+([-+]?\d*\.?\d+)\s+([-+]?\d*\.?\d+)\s+([-+]?\d*\.?\d+)(?:\s*\/\s*([-+]?\d*\.?\d+))?\s*\)/i
      );
      if (srgb) {
        return {
          rgb: [Number(srgb[1]), Number(srgb[2]), Number(srgb[3])].map((channel) => channel * 255),
          alpha: srgb[4] === undefined ? 1 : Number(srgb[4]),
        };
      }

      const channels = (value.match(/[-+]?\d*\.?\d+/g) ?? []).map(Number);
      return {
        rgb: channels.slice(0, 3),
        alpha: channels.length > 3 ? channels[3] : 1,
      };
    };
    const linear = (value: number) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    };
    const luminance = (rgb: number[]) =>
      rgb.slice(0, 3).map(linear).reduce((sum, value, index) =>
        sum + value * [0.2126, 0.7152, 0.0722][index], 0
      );
    const composite = (foreground: ReturnType<typeof parse>, background: number[]) =>
      foreground.rgb.map((channel, index) =>
        channel * foreground.alpha + background[index] * (1 - foreground.alpha)
      );
    const contrast = (foreground: number[], background: number[]) => {
      const first = luminance(foreground);
      const second = luminance(background);
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    };

    const root = getComputedStyle(document.documentElement);
    const rgbFromHex = (value: string) => {
      const clean = value.trim().replace('#', '');
      return [0, 2, 4].map((offset) => parseInt(clean.slice(offset, offset + 2), 16));
    };
    const coal = rgbFromHex(root.getPropertyValue('--coal'));
    const input = document.querySelector<HTMLInputElement>('#enquiry-name');
    const placeholder = input ? parse(getComputedStyle(input, '::placeholder').color) : { rgb: [], alpha: 1 };
    const inputBorder = input ? parse(getComputedStyle(input).borderTopColor) : { rgb: [], alpha: 1 };
    const inputBackground = input ? parse(getComputedStyle(input).backgroundColor) : { rgb: [], alpha: 1 };
    const pageBackground = rgbFromHex(root.getPropertyValue('--obsidian'));
    const footerWordmark = document.querySelector<HTMLElement>('.f-word');
    const footerStroke = footerWordmark ? parse(getComputedStyle(footerWordmark).webkitTextStrokeColor) : { rgb: [], alpha: 1 };

    const renderedInputBackground = composite(inputBackground, pageBackground);
    return {
      grayOnCoal: contrast(rgbFromHex(root.getPropertyValue('--gray')), coal),
      dimOnCoal: contrast(rgbFromHex(root.getPropertyValue('--dim')), coal),
      placeholder: contrast(composite(placeholder, renderedInputBackground), renderedInputBackground),
      inputBorder: contrast(composite(inputBorder, renderedInputBackground), renderedInputBackground),
      footerStroke: contrast(composite(footerStroke, pageBackground), pageBackground),
    };
  });

  expect(measured.grayOnCoal).toBeGreaterThanOrEqual(4.5);
  expect(measured.dimOnCoal).toBeGreaterThanOrEqual(4.5);
  expect(measured.placeholder).toBeGreaterThanOrEqual(4.5);
  expect(measured.inputBorder).toBeGreaterThanOrEqual(3);
  expect(measured.footerStroke).toBeGreaterThanOrEqual(3);
});

test('case-study links use a clear high-contrast action style', async ({ page }) => {
  await page.goto('/en');
  const firstProject = page.locator('#project-01');
  const visitLink = firstProject.getByRole('link', { name: 'Visit live site', exact: true });

  await expect(visitLink).toHaveClass(/k-btn-solid/);
  await expect(visitLink).toHaveAttribute('href', 'https://radia-store.vercel.app/');
});

test('French e-commerce offer keeps its localized price and call to action', async ({ page }) => {
  await page.goto('/fr');
  const offer = page.getByTestId('ecommerce-offer');

  await expect(offer).toContainText('Sur devis, dès 150 000 DZD');
  await page.locator('#engagement').getByRole('button', { name: 'International · USD' }).click();
  await expect(offer).toContainText('Sur devis, dès 1 200 $');
  await expect(offer.getByRole('button', { name: 'Parlons de votre boutique' })).toBeVisible();
});


test('mobile menu trigger is a simple control with a 44px touch target', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The menu trigger is specific to the mobile layout.');
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  const menuButton = page.getByRole('button', { name: 'Menu' });
  await expect(menuButton).toBeVisible();
  await expect(menuButton).not.toHaveClass(/glass-surface/);
  const bounds = await menuButton.boundingBox();
  if (!bounds) throw new Error('Mobile menu trigger must have measurable bounds.');
  expect(bounds.height).toBeGreaterThanOrEqual(44);
  expect(bounds.width).toBeGreaterThanOrEqual(44);
});

test('mobile navigation traps focus inside the dialog and restores it after Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The focus-managed drawer is specific to mobile navigation.');
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  const menuButton = page.locator('#nav .mobile-menu-trigger');
  const drawer = page.getByRole('dialog', { name: 'Main navigation' });
  await expect(menuButton).toHaveAccessibleName('Menu');
  await menuButton.click();
  await expect(drawer).toBeVisible();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await expect(menuButton).toBeHidden();

  const closeButton = drawer.getByRole('button', { name: 'Close' });
  const lastAction = drawer.getByRole('link', { name: 'Start a project' });
  await expect(closeButton).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(lastAction).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(closeButton).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect(menuButton).toHaveAccessibleName('Menu');
  await expect(menuButton).toBeFocused();
});

test('WebGL background follows reduced-motion changes while the page is open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  const canvas = page.locator('#gl');
  const supportsWebGL = await canvas.evaluate((element) =>
    Boolean((element as HTMLCanvasElement).getContext('webgl'))
  );
  test.skip(!supportsWebGL, 'This browser context does not provide WebGL.');

  await expect(canvas).toHaveClass(/on/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(canvas).not.toHaveClass(/on/);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(canvas).toHaveClass(/on/);
});

test('touch-closing the mobile drawer does not force focus onto the menu trigger', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Touch focus behavior is specific to mobile navigation.');
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  const menuButton = page.locator('#nav .mobile-menu-trigger');
  await menuButton.tap();
  const drawer = page.getByRole('dialog', { name: 'Main navigation' });
  const closeButton = drawer.getByRole('button', { name: 'Close' });
  await expect(closeButton).toBeFocused();

  await closeButton.tap();
  await expect(drawer).toBeHidden();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect(menuButton).not.toBeFocused();
  expect(await menuButton.evaluate((element) => element.matches(':focus-visible'))).toBe(false);
});


test('services marquee exposes one accessible copy and stops when reduced motion is enabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });

  const track = page.locator('.mq-track');
  const initialState = await track.evaluate((element) => {
    const groups = Array.from(element.querySelectorAll<HTMLElement>('.mq-group'));
    return {
      groupCount: groups.length,
      accessibleGroupHidden: groups[0]?.getAttribute('aria-hidden'),
      duplicateGroupHidden: groups[1]?.getAttribute('aria-hidden'),
      accessibleItemCount: groups[0]?.querySelectorAll('.mq-item').length ?? 0,
    };
  });
  expect(initialState).toEqual({
    groupCount: 2,
    accessibleGroupHidden: null,
    duplicateGroupHidden: 'true',
    accessibleItemCount: 5,
  });
  await page.locator('.marquee-band').evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top - window.innerHeight * 0.6), behavior: 'instant' });
  });
  await expect.poll(() => track.evaluate((element) => element.style.transform)).not.toBe('');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  const stoppedTransform = await track.evaluate((element) => element.style.transform);
  await page.waitForTimeout(160);
  await expect.poll(() => track.evaluate((element) => element.style.transform)).toBe(stoppedTransform);
});

test('WebGL background does not initialize when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#gl')).not.toHaveClass(/on/);
});


test('contact endpoint enforces the streamed body limit without Content-Length', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' });
  const payload = {
    name: 'Streamed Test',
    email: 'streamed@example.test',
    company: '',
    projectType: 'custom-software',
    engagementModel: 'focused',
    message: 'x'.repeat(12_100),
    consent: true,
  };
  const bytes = Buffer.from(JSON.stringify(payload), 'utf8');
  const result = await new Promise<{ status?: number; body: string }>((resolve, reject) => {
    const outgoing = nodeHttpRequest(
      new URL('/api/contact', page.url()),
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'transfer-encoding': 'chunked',
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on('data', (chunk: Buffer | string) => chunks.push(Buffer.from(chunk)));
        response.on('error', reject);
        response.on('end', () => {
          resolve({
            status: response.statusCode,
            body: Buffer.concat(chunks).toString('utf8'),
          });
        });
      }
    );
    outgoing.on('error', reject);
    // Two writes exercise the HTTP/1.1 chunked body path without Content-Length.
    outgoing.write(bytes.subarray(0, 1_024));
    outgoing.end(bytes.subarray(1_024));
  });

  expect(result.status).toBe(413);
  expect(JSON.parse(result.body)).toMatchObject({ code: 'payload_too_large' });
});


test('CryptoBrainNews title fits the standalone Work index at 360px in both locales', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const locale of ['en', 'fr'] as const) {
    await page.goto(`/${locale}/work`, { waitUntil: 'domcontentloaded' });
    const article = page.locator('#project-04');
    const title = article.getByRole('heading', { level: 2, name: 'CRYPTOBRAINNEWS' });
    await expect(title).toBeVisible();
    const [titleBox, articleBox] = await Promise.all([title.boundingBox(), article.boundingBox()]);
    if (!titleBox || !articleBox) throw new Error('CryptoBrainNews title must have measurable bounds.');
    expect(titleBox.x).toBeGreaterThanOrEqual(articleBox.x - 1);
    expect(titleBox.x + titleBox.width).toBeLessThanOrEqual(articleBox.x + articleBox.width + 1);
  }
});

test('contact form presents actionable messages for API rate-limit, size and validation responses', async ({ page }) => {
  await page.goto('/en');
  const form = page.locator('#contact form');
  await page.locator('#enquiry-name').fill('API Test Client');
  await page.locator('#enquiry-email').fill('api@example.test');
  await page.locator('#enquiry-message').fill('Please build a small internal workflow dashboard for our team.');
  await page.locator('#enquiry-consent').check();
  await form.getByRole('button', { name: 'Prepare project brief' }).click();

  const result = page.locator('#contact-brief');
  await expect(result.getByRole('heading', { name: 'Your project brief is ready' })).toBeVisible();

  const scenarios = [
    {
      status: 429,
      code: 'rate_limited',
      message: 'Too many attempts have been made.',
      retryable: true,
    },
    {
      status: 413,
      code: 'payload_too_large',
      message: 'This enquiry exceeds the server size limit.',
      retryable: false,
    },
    {
      status: 400,
      code: 'invalid_enquiry',
      message: 'The server could not validate this enquiry.',
      retryable: false,
    },
  ];
  let activeScenario = scenarios[0];
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: activeScenario.status,
      contentType: 'application/json',
      body: JSON.stringify({ ok: false, code: activeScenario.code }),
    });
  });

  for (let index = 0; index < scenarios.length; index += 1) {
    activeScenario = scenarios[index];
    if (index > 0) {
      await result.getByRole('button', { name: 'Edit enquiry' }).click();
      await form.getByRole('button', { name: 'Prepare project brief' }).click();
      await expect(result.getByRole('heading', { name: 'Your project brief is ready' })).toBeVisible();
    }

    await result.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(result.getByRole('alert')).toContainText(scenarios[index].message);

    if (scenarios[index].retryable) {
      await expect(result.getByRole('button', { name: 'Try again' })).toBeVisible();
    } else {
      await expect(result.getByRole('button', { name: 'Send enquiry' })).toHaveCount(0);
    }
  }
});
