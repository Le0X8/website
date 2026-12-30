<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		as?: 'div' | 'article';
		class?: ClassValue;
		children: Snippet;
	}

	let { as = 'div', class: className, children }: Props = $props();
</script>

<svelte:element this={as} class={['bg-black/33', 'rounded-2xl', 'px-6 py-4', className]}>
	{@render children()}
</svelte:element>
