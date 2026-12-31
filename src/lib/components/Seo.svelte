<script lang="ts">
	import { page } from '$app/state';
	import { language } from '#lib/language.ts';
	import { accounts, description as about, job, name, site, study } from '#lib/profile.ts';

	interface Props {
		/** Leave out on the home page. */
		title?: string;
		description?: string;
		/** Keeps the page out of search engines. */
		noindex?: boolean;
	}

	let { title, description = about, noindex = false }: Props = $props();

	let fullTitle = $derived(title ? `${title} – ${name}` : name);
	let url = $derived(new URL(page.url.pathname, site).href);
	let isHome = $derived(page.url.pathname === '/');

	const person = {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		mainEntity: {
			'@type': 'Person',
			name,
			url: site,
			image: `${site}/preview.png`,
			jobTitle: job.title,
			worksFor: { '@type': 'Organization', name: job.legalName },
			affiliation: { '@type': 'CollegeOrUniversity', name: study.fullName },
			sameAs: [accounts.github.href, accounts.linkedin.href, accounts.telegram.href]
		}
	};
	const structuredData = `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</${'script'}>`;
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={url} />
	{/if}

	<meta property="og:type" content={isHome ? 'profile' : 'website'} />
	<meta property="og:site_name" content={name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={language(page.url.pathname).replace('-', '_')} />
	<meta property="og:image" content="{site}/preview.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Business card of {name}" />
	<meta name="twitter:card" content="summary_large_image" />

	{#if isHome && !noindex}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- built from constants above -->
		{@html structuredData}
	{/if}
</svelte:head>
