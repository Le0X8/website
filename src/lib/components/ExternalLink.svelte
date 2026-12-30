<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		href: string;
		class?: ClassValue;
		children: Snippet;
	}

	let { href, class: className, children }: Props = $props();
</script>

<a {href} rel="external" class={['underline', className]}>{@render children()}</a>
