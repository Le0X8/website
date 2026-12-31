import { site } from '#lib/profile.ts';

// The legal pages are not meant to be found through search engines.
const pages = ['/'];

export const GET = () =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((path) => `	<url><loc>${site}${path}</loc></url>`).join('\n')}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
