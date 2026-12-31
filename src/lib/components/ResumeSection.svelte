<script lang="ts">
	import type { Snippet } from 'svelte';
	import HeadingAnchor from './HeadingAnchor.svelte';

	interface Props {
		/** Part of public links, so keep it when the title changes. */
		id: string;
		title: string;
		icon: Snippet;
		children?: Snippet;
	}

	let { id, title, icon, children }: Props = $props();
</script>

<section>
	<h2
		{id}
		class="group flex scroll-mt-24 items-center gap-3 border-b border-teal-700 pb-2 text-3xl font-semibold md:scroll-mt-8 print:pb-1 print:text-2xl"
	>
		{@render icon()}
		<span>{title} <HeadingAnchor {id} {title} /></span>
	</h2>
	<div class="mt-4 space-y-4 print:mt-2 print:space-y-2">{@render children?.()}</div>
</section>
