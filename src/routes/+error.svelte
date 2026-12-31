<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Footer from '#lib/components/Footer.svelte';
	import Seo from '#lib/components/Seo.svelte';

	let missing = $derived(page.status === 404);
	let title = $derived(missing ? 'Page not found' : 'Something went wrong');
</script>

<Seo {title} noindex />

<div class="mx-auto flex min-h-svh max-w-240 flex-col px-4">
	<main class="flex grow flex-col items-center justify-center py-16">
		<div class="flex w-full max-w-176 flex-col bg-black/33 sm:flex-row">
			<p
				class="flex items-center justify-center bg-teal-700 px-10 py-8 text-8xl font-semibold text-white"
			>
				{page.status}
			</p>
			<div class="flex min-w-0 grow flex-col gap-4 p-8">
				<h1 class="text-4xl font-semibold">{title}</h1>
				<p class="font-mono text-sm wrap-anywhere text-zinc-400">
					<span class="text-lime-600">leonard@lesinski</span>:<span class="text-sky-500">~</span>$
					{#if missing}
						cd {page.url.pathname}<br />cd: no such file or directory
					{:else}
						systemctl status website<br />{page.error?.message}
					{/if}
				</p>
				<a href={resolve('/')} class="flex items-center gap-2 text-lg hover:underline">
					<ArrowLeft class="size-5" aria-hidden="true" /> back to home
				</a>
			</div>
		</div>
	</main>
	<Footer />
</div>
