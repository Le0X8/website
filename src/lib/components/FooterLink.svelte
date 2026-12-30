<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ResolvedPathname } from '$app/types';

	interface Props {
		/** The link target, passed through `resolve()` from `$app/paths`. */
		href: ResolvedPathname;
		children: Snippet;
	}

	let { href, children }: Props = $props();
</script>

<a {href} class={['hover:underline']}>{@render children()}</a>
