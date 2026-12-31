<script lang="ts">
	import './layout.css';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/Footer.svelte';
	import { language } from '#lib/language.ts';
	import { name } from '#lib/profile.ts';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	// The home page and the error page bring their own layout.
	let bare = $derived(page.url.pathname === '/' || page.error !== null);

	let { children }: LayoutProps = $props();

	$effect(() => {
		document.documentElement.lang = language(page.url.pathname);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
</svelte:head>

<!-- The gradient stays in place while the noise scrolls with the page. -->
<div class="fixed inset-0 -z-10 bg-linear-to-br from-zinc-950 to-zinc-900 print:hidden"></div>

<div
	class="min-h-screen w-full bg-[url(/noise.png)] bg-size-[128px_128px] font-serif text-zinc-200 bg-blend-overlay print:min-h-0 print:bg-none print:text-zinc-900"
>
	{#if bare}
		{@render children()}
	{:else}
		<main class="mx-auto flex min-h-svh max-w-240 flex-col gap-8 px-4 pt-16">
			<article
				class={[
					'grow',
					'[&_a]:hover:underline',
					'[&_h1]:text-5xl [&_h1]:font-semibold',
					'[&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold',
					'[&_p]:my-4',
					'[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6',
					'[&_li_a]:underline [&_p_a]:underline',
					'[&_img]:my-4'
				]}
			>
				<a href={resolve('/')} class="mb-4 flex flex-wrap items-center justify-between gap-x-8">
					<span class="text-2xl">{name}</span>
					<span lang="en-US" class="flex items-center gap-1 text-zinc-400">
						<ArrowLeft class="size-4" aria-hidden="true" /> back to home
					</span>
				</a>

				{@render children()}
			</article>

			<Footer />
		</main>
	{/if}
</div>
