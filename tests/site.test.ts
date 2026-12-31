import { expect, test } from '@playwright/test';

test('pages are locked down', async ({ request }) => {
	const headers = (await request.get('/')).headers();
	const policy = headers['content-security-policy'];
	expect(policy).toContain("default-src 'none'");
	expect(policy).toContain("frame-ancestors 'none'");
	expect(policy).toContain("require-trusted-types-for 'script'");
	expect(policy).not.toMatch(/script-src[^;]*unsafe/);
	expect(headers['x-frame-options']).toBe('DENY');
	expect(headers['x-content-type-options']).toBe('nosniff');
	expect(headers['strict-transport-security']).toBeTruthy();
	expect((await request.get('/preview.png')).headers()['x-content-type-options']).toBe('nosniff');
});

test('Matrix servers and clients can read their configuration', async ({ request }) => {
	for (const path of ['client', 'server']) {
		const response = await request.get(`/.well-known/matrix/${path}`);
		expect(response.ok()).toBe(true);
		expect(response.headers()['content-type']).toContain('application/json');
	}
	const client = await request.get('/.well-known/matrix/client');
	expect(client.headers()['access-control-allow-origin']).toBe('*');
	expect(client.headers()['cross-origin-resource-policy']).toBeUndefined();
});

test('the email address is not in the HTML, but shows up in the browser', async ({ page }) => {
	const response = await page.goto('/');
	expect(await response!.text()).not.toMatch(/mailto:|[\w.]+@[\w-]+\.\w/);
	await expect(page.locator('.card a[href^="mailto:"]')).toBeVisible();
});

test('search and link previews', async ({ page, request }) => {
	await page.goto('/');
	await expect(page).toHaveTitle('Leonard Lesinski');
	await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://les.in.ski/');
	await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{50,}/);
	const image = await page.locator('meta[property="og:image"]').getAttribute('content');
	expect((await request.get(new URL(image!).pathname)).ok()).toBe(true);
	const data = await page.locator('script[type="application/ld+json"]').textContent();
	expect(JSON.parse(data!)).toMatchObject({ '@type': 'ProfilePage' });
	expect(await (await request.get('/sitemap.xml')).text()).toContain('https://les.in.ski/');
});

test('languages', async ({ page }) => {
	for (const [path, language] of [
		['/', 'en-US'],
		['/legal/privacy', 'en-US'],
		['/legal/imprint', 'de-DE']
	]) {
		await page.goto(path);
		await expect(page.locator('html')).toHaveAttribute('lang', language);
	}
});

test('missing pages', async ({ page }) => {
	const response = await page.goto('/nope');
	expect(response!.status()).toBe(404);
	await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
	await page.getByRole('link', { name: 'back to home' }).click();
	await expect(page).toHaveURL('/');
});
