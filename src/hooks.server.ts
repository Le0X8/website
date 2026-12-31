import type { Handle } from '@sveltejs/kit/hooks';
import { language } from '#lib/language.ts';

// The Content Security Policy is configured in vite.config.ts, static files are covered by _headers.
const securityHeaders = {
	'Strict-Transport-Security': 'max-age=63072000',
	'X-Content-Type-Options': 'nosniff',
	'X-Frame-Options': 'DENY',
	'Referrer-Policy': 'no-referrer',
	'Permissions-Policy':
		'accelerometer=(), autoplay=(), bluetooth=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), hid=(), idle-detection=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), serial=(), usb=(), web-share=(), xr-spatial-tracking=()'
};

// Only for pages. The Matrix endpoints have to stay readable for other origins.
const pageHeaders = {
	'Cross-Origin-Opener-Policy': 'same-origin',
	'Cross-Origin-Embedder-Policy': 'require-corp',
	'Cross-Origin-Resource-Policy': 'same-origin'
};

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', language(event.url.pathname)),
		// Loading the main font early avoids a visible font swap.
		preload: ({ type, path }) =>
			type === 'js' ||
			type === 'css' ||
			(type === 'font' && path.includes('crimson-pro-latin-wght-normal'))
	});

	const isPage = response.headers.get('Content-Type')?.startsWith('text/html');
	const headers = { ...securityHeaders, ...(isPage && pageHeaders) };
	for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
	return response;
};
