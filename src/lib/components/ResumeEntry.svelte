<script lang="ts">
	import HeadingAnchor from './HeadingAnchor.svelte';
	import TagList from './TagList.svelte';

	interface Props {
		/** Part of public links, so keep it when the title changes. */
		id: string;
		title: string;
		/** Links the title to an external page. */
		href?: string;
		organization?: string;
		period?: string;
		description?: string;
		tags?: string[];
	}

	let { id, title, href, organization, period, description, tags }: Props = $props();
</script>

<article class="bg-black/33 px-6 py-4 print:bg-zinc-100 print:px-3 print:py-2">
	<div class="flex flex-wrap items-baseline justify-between gap-x-6">
		<h3 {id} class="group scroll-mt-28 text-2xl font-semibold md:scroll-mt-12 print:text-lg">
			{#if href}
				<a {href} rel="external" class="hover:underline">{title}</a>
			{:else}
				{title}
			{/if}
			<HeadingAnchor {id} {title} />
		</h3>
		{#if period}<p class="text-zinc-400 print:text-zinc-600">{period}</p>{/if}
	</div>
	{#if organization}<p class="text-lg text-zinc-400 print:text-base print:text-zinc-600">
			{organization}
		</p>{/if}
	{#if description}<p class="mt-1 text-lg print:mt-0 print:text-base">{description}</p>{/if}
	{#if tags}<div class="mt-3 print:mt-1"><TagList {tags} /></div>{/if}
</article>
