<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		icon: Snippet;
		children?: Snippet;
	}

	let { title, icon, children }: Props = $props();
</script>

<section>
	<h2 class="flex items-center gap-3 border-b border-teal-700 pb-2 text-3xl font-semibold">
		{@render icon()}
		{title}
	</h2>
	<div class="mt-4">{@render children?.()}</div>
</section>
