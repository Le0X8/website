<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import ResumeEntry from './ResumeEntry.svelte';

	interface Props {
		entries: ComponentProps<typeof ResumeEntry>[];
	}

	let { entries }: Props = $props();
</script>

<ol>
	{#each entries as entry, i (entry.title)}
		<li class="relative pb-4 pl-8 last:pb-0 print:pb-2 print:pl-6">
			{#if i === 0}
				<!-- Fades out towards the top, as the road continues. -->
				<div
					class="absolute -top-4 left-1.5 h-12 w-px -translate-x-1/2 bg-linear-to-t from-teal-700 to-transparent print:-top-2 print:h-7.5"
				></div>
			{/if}
			{#if i < entries.length - 1}
				<!-- Runs from this marker to the next one. -->
				<div
					class="absolute top-8 -bottom-8 left-1.5 w-px -translate-x-1/2 bg-teal-700 print:top-5.5 print:-bottom-5.5"
				></div>
			{/if}
			<div class="absolute top-6.5 left-0 size-3 bg-teal-700 print:top-4"></div>
			<ResumeEntry {...entry} />
		</li>
	{/each}
</ol>
