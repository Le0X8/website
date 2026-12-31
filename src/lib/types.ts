import type { Snippet } from 'svelte';

export interface EmailLink {
	/** Only set once the address is decoded. */
	href?: string;
	text: Snippet;
}
