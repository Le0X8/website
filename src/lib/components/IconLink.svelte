<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		href?: string;
		class?: ClassValue;
		icon?: Snippet;
		/** On small screens, the label is only available to screen readers. */
		children?: Snippet;
	}

	let { href, class: className, icon, children }: Props = $props();
</script>

<a {href} rel="external" class={['flex items-center whitespace-nowrap hover:underline', className]}>
	{@render icon?.()}
	{#if children}<span class="sr-only side:not-sr-only">{@render children()}</span>{/if}
</a>
