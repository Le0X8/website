<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import FooterLink from '#lib/components/FooterLink.svelte';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let root = $derived(page.url.pathname === '/');

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class={['bg-linear-to-br from-zinc-950 to-zinc-900', 'font-serif text-zinc-200']}>
	<div
		class={['min-h-screen w-full', 'bg-[url(/noise.png)] bg-size-[256px_256px] bg-blend-overlay']}
	>
		<main class={['flex flex-col', 'gap-8', 'max-w-240', 'mx-auto', 'px-4', 'pt-60']}>
			{#if root}
				{@render children()}
			{:else}
				<article
					class={[
						'[&_a]:hover:underline',
						'[&_h1]:text-5xl [&_h1]:font-semibold',
						'[&_h2]:text-2xl [&_h2]:font-semibold',
						'[&_p]:my-4',
						'[&_img]:my-4 [&_img]:rounded-lg'
					]}
				>
					<a href={resolve('/')} class={['block', 'mb-4']}>
						<span class={['text-2xl']}>Leonard Lesinski</span>
						<span class={['float-right', 'text-zinc-500']}>&larr; back to home</span>
					</a>

					{@render children()}
				</article>
			{/if}

			<footer>
				<p>
					<span class={['float-left']}>(c) 2021-2027 Leonard Lesinski</span>
					<span class={['float-right', 'text-zinc-500']}>
						<FooterLink href={resolve('/legal/imprint')}>Imprint</FooterLink> |
						<FooterLink href={resolve('/legal/privacy')}>Privacy Policy</FooterLink>
					</span>
				</p>
			</footer>
		</main>
	</div>
</div>
