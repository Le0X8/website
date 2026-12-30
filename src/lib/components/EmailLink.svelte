<script lang="ts">
	import { onMount } from 'svelte';
	import Mail from '@lucide/svelte/icons/mail';
	import IconLink from './IconLink.svelte';

	// btoa('<email>').split('').map((c,i)=>i.toString(36)+c).sort(()=>Math.random()-.5).join('.')
	const redacted = '3v.2V.0T.1G.7y.5m.4b.6F.dX.eM.cZ.fu.8Z.9E.bM.aB.ju.hW.ga.i4.np.kc.l2.mt';

	let address = $state<string>();

	// Decode only in the browser, so the address never appears in the server-rendered HTML.
	onMount(() => {
		address = atob(
			redacted
				.split('.')
				.sort((a, b) => a[0].localeCompare(b[0]))
				.map((c) => c.slice(1))
				.join('')
		);
	});
</script>

<IconLink href={address && `mailto:${address}`}>
	{#snippet icon()}<Mail class="size-5 shrink-0" aria-hidden="true" />{/snippet}
	<span class="lowercase">{address ?? 'please wait...'}</span>
</IconLink>
