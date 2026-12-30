<script lang="ts">
	import { slug } from '#lib/slug.ts';
	import HeadingAnchor from './HeadingAnchor.svelte';
	import TagList from './TagList.svelte';

	interface Props {
		title: string;
		/** Links the title to an external page. */
		href?: string;
		organization?: string;
		period?: string;
		description?: string;
		tags?: string[];
	}

	let { title, href, organization, period, description, tags }: Props = $props();

	let id = $derived(slug(title));
</script>

<article class="bg-black/33 px-6 py-4">
	<div class="flex flex-wrap items-baseline justify-between gap-x-6">
		<h3 {id} class="group scroll-mt-28 text-2xl font-semibold md:scroll-mt-12">
			{#if href}
				<a {href} rel="external" class="hover:underline">{title}</a>
			{:else}
				{title}
			{/if}
			<HeadingAnchor {id} {title} />
		</h3>
		{#if period}<p class="text-zinc-400">{period}</p>{/if}
	</div>
	{#if organization}<p class="text-lg text-zinc-400">{organization}</p>{/if}
	{#if description}<p class="mt-1 text-lg">{description}</p>{/if}
	{#if tags}<div class="mt-3"><TagList {tags} /></div>{/if}
</article>
