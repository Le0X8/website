<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href?: string;
		icon: Snippet;
		children: Snippet;
	}

	let { href, icon, children }: Props = $props();
</script>

<a {href} rel="external" class="flex items-center gap-2 whitespace-nowrap hover:underline">
	{@render icon()}
	<span class="label">{@render children()}</span>
</a>
