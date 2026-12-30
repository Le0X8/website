<script lang="ts">
	import { resolve } from '$app/paths';
	import FooterLink from './FooterLink.svelte';
</script>

<footer class="flex flex-wrap justify-between gap-x-8 py-4">
	<span>(c) 2021-2027 Leonard Lesinski</span>
	<span class="text-zinc-400">
		<FooterLink href={resolve('/legal/imprint')}>Imprint</FooterLink> |
		<FooterLink href={resolve('/legal/privacy')}>Privacy Policy</FooterLink>
	</span>
</footer>
