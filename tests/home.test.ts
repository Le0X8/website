import { expect, test, type Page } from '@playwright/test';

const top = (page: Page) => page.evaluate(() => Math.round(scrollY));
const phase = (page: Page) => page.locator('header[data-phase]');

const open = async (page: Page, path = '/') => {
	const errors: string[] = [];
	page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
	page.on('pageerror', (error) => errors.push(error.message));
	await page.goto(path, { waitUntil: 'networkidle' });
	return errors;
};

test('morphs between card and resume, without errors or policy violations', async ({ page }) => {
	const errors = await open(page);
	await expect(phase(page)).toHaveAttribute('data-phase', 'card');
	await page.mouse.wheel(0, 100);
	await expect(phase(page)).toHaveAttribute('data-phase', 'morph');
	await expect(phase(page)).toHaveAttribute('data-phase', 'dock');
	await expect(page.locator('#content')).toHaveCSS('opacity', '1');
	await page.mouse.wheel(0, -500);
	await expect(phase(page)).toHaveAttribute('data-phase', 'card');
	expect(errors).toEqual([]);
});

test('fast scrolling stops at the start of the resume', async ({ page }) => {
	await open(page);
	for (let i = 0; i < 6; i++) await page.mouse.wheel(0, 120);
	await page.waitForTimeout(300);
	expect(await top(page)).toBe(80);
	await page.waitForTimeout(600);
	await page.mouse.wheel(0, 120);
	await expect.poll(() => top(page)).toBeGreaterThan(80);
});

test('a swipe on a touch screen stops at the start of the resume', async ({ browser }) => {
	const context = await browser.newContext({
		viewport: { width: 375, height: 667 },
		hasTouch: true,
		isMobile: true
	});
	const page = await context.newPage();
	await open(page);
	const session = await context.newCDPSession(page);
	const swipe = async () => {
		const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', y?: number) =>
			session.send('Input.dispatchTouchEvent', {
				type,
				touchPoints: y === undefined ? [] : [{ x: 180, y }]
			});
		await touch('touchStart', 500);
		for (let y = 460; y > 120; y -= 40) await touch('touchMove', y);
		await touch('touchEnd');
	};
	await swipe();
	await page.waitForTimeout(900);
	expect(await top(page)).toBe(80);
	await swipe();
	await expect.poll(() => top(page)).toBeGreaterThan(80);
	await context.close();
});

test('reduced motion only holds until the gesture ends', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await open(page);
	for (let i = 0; i < 4; i++) await page.mouse.wheel(0, 120);
	await expect(phase(page)).toHaveAttribute('data-phase', 'dock');
	expect(await top(page)).toBe(80);
	await page.waitForTimeout(250);
	await page.mouse.wheel(0, 120);
	await expect.poll(() => top(page)).toBeGreaterThan(80);
});

test('links to headings open the resume right away', async ({ page }) => {
	await open(page, '/#projects');
	await expect(phase(page)).toHaveAttribute('data-phase', 'dock');
	await expect(page.locator('#projects')).toBeInViewport();
	const before = await top(page);
	await page.reload({ waitUntil: 'networkidle' });
	expect(await top(page)).toBe(before);
	await expect(page.locator('html')).not.toHaveAttribute('data-resume');
});

test('reloading while scrolled down never shows the card', async ({ page }) => {
	await open(page);
	await page.mouse.wheel(0, 100);
	await expect(phase(page)).toHaveAttribute('data-phase', 'dock');
	await page.addInitScript(() => {
		const seen: string[] = [];
		Object.assign(window, { seen });
		const check = () => {
			const card = document.querySelector('header .card');
			if (card) seen.push(getComputedStyle(card).visibility);
			requestAnimationFrame(check);
		};
		requestAnimationFrame(check);
	});
	await page.reload({ waitUntil: 'networkidle' });
	const seen = await page.evaluate(() => (window as unknown as { seen: string[] }).seen);
	expect(seen.length).toBeGreaterThan(0);
	expect(new Set(seen)).toEqual(new Set(['hidden']));
});

test('heading ids are unique', async ({ page }) => {
	await open(page);
	const ids = await page.locator('[id]').evaluateAll((all) => all.map((element) => element.id));
	expect(new Set(ids).size).toBe(ids.length);
});

for (const [width, height] of [
	[320, 568],
	[375, 667],
	[390, 844],
	[740, 360],
	[768, 1024],
	[1440, 900]
]) {
	test(`fits a ${width}x${height} screen`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await open(page);
		const card = (await page.locator('.card > .surface').boundingBox())!;
		expect(card.x).toBeGreaterThanOrEqual(0);
		expect(card.y).toBeGreaterThanOrEqual(0);
		expect(card.x + card.width).toBeLessThanOrEqual(width);
		expect(card.y + card.height).toBeLessThanOrEqual(height);
		await page.mouse.wheel(0, 100);
		await expect(phase(page)).toHaveAttribute('data-phase', 'dock');
		// Nothing sticks out of the dock, and the page doesn't scroll sideways.
		const overflow = await page
			.locator('.dock')
			.evaluate((dock) => [
				dock.scrollWidth - dock.clientWidth,
				dock.scrollHeight - dock.clientHeight
			]);
		expect(overflow).toEqual([0, 0]);
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
		).toBeLessThanOrEqual(0);
		if (width < 768) {
			for (const link of await page.locator('.dock a:visible').all()) {
				const box = (await link.boundingBox())!;
				expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(35);
			}
		}
	});
}

for (const [name, width, scroll] of [
	['card', 1440, 0],
	['resume', 1440, 900],
	['phone', 390, 0]
] as const) {
	test(`prints on a single A4 page (${name})`, async ({ page }) => {
		await page.setViewportSize({ width, height: 844 });
		await open(page);
		if (scroll) await page.evaluate((y) => scrollTo(0, y), scroll);
		const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
		expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
		await page.emulateMedia({ media: 'print' });
		await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
		await expect(page.locator('.dock')).toBeVisible();
		await expect(page.locator('.card')).toBeHidden();
	});
}

test('paper gets the sidebar, even if it is as narrow as a phone', async ({ page }) => {
	await page.setViewportSize({ width: 600, height: 900 });
	await open(page);
	await page.emulateMedia({ media: 'print' });
	const dock = (await page.locator('.dock').boundingBox())!;
	const main = (await page.locator('main').boundingBox())!;
	expect(dock.height).toBeGreaterThan(dock.width);
	expect(main.x).toBeGreaterThanOrEqual(dock.x + dock.width);
});

test('works without JavaScript', async ({ browser, baseURL }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto(baseURL!);
	await expect(page.locator('.card h1')).toBeVisible();
	await expect(page.locator('#content')).toHaveCSS('opacity', '1');
	await context.close();
});
