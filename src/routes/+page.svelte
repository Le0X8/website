<script lang="ts">
	import Briefcase from '@lucide/svelte/icons/briefcase';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import FolderGit from '@lucide/svelte/icons/folder-git-2';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { innerHeight, scrollY } from 'svelte/reactivity/window';
	import Footer from '#lib/components/Footer.svelte';
	import ProfilePanel from '#lib/components/ProfilePanel.svelte';
	import ResumeEntry from '#lib/components/ResumeEntry.svelte';
	import ResumeSection from '#lib/components/ResumeSection.svelte';

	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});

	// The card is fully docked after scrolling 70% of the screen height.
	let progress = $derived.by(() => {
		if (!mounted) return 0;
		const linear = Math.min(
			Math.max((scrollY.current ?? 0) / ((innerHeight.current || 1) * 0.7), 0),
			1
		);
		if (prefersReducedMotion.current) return linear < 0.5 ? 0 : 1;
		return linear;
	});
</script>

<svelte:head>
	<title>Leonard Lesinski</title>
</svelte:head>

<div class="relative h-svh">
	<ProfilePanel {progress} fixed={mounted} />

	<a
		href="#resume"
		class="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center text-zinc-400 hover:text-zinc-200"
		style:opacity={Math.max(1 - progress * 5, 0)}
	>
		Resume
		<ChevronDown class="size-6" aria-hidden="true" />
	</a>
</div>

<div class="md:pl-88">
	<main
		id="resume"
		class="mx-auto flex min-h-svh max-w-240 flex-col gap-12 px-4 pt-28 md:px-12 md:pt-16"
		style:opacity={mounted ? Math.max(progress * 2 - 1, 0) : 1}
	>
		<ResumeSection title="Experience">
			{#snippet icon()}<Briefcase class="size-7" aria-hidden="true" />{/snippet}
			<ResumeEntry title="NOC" organization="Knipp" />
		</ResumeSection>

		<ResumeSection title="Education">
			{#snippet icon()}<GraduationCap class="size-7" aria-hidden="true" />{/snippet}
			<ResumeEntry title="Computer Science" organization="TU Dortmund" />
		</ResumeSection>

		<ResumeSection title="Projects">
			{#snippet icon()}<FolderGit class="size-7" aria-hidden="true" />{/snippet}
		</ResumeSection>

		<div class="bg-black/33 px-6 py-4 font-mono">
			<span class="text-lime-600">leonard@lesinski</span>:<span class="text-sky-600">~</span>$ curl
			-L les.in.ski
		</div>

		<div class="mt-auto"><Footer /></div>
	</main>
</div>
