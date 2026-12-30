<script lang="ts">
	import BuildingComplex from '@lucide/svelte/icons/building-complex';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import CodeXml from '@lucide/svelte/icons/code-xml';
	import FolderGit from '@lucide/svelte/icons/folder-git-2';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import Bike from '@lucide/svelte/icons/bike';
	import Languages from '@lucide/svelte/icons/languages';
	import { cubicInOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import { scrollY } from 'svelte/reactivity/window';
	import Footer from '#lib/components/Footer.svelte';
	import ProfilePanel from '#lib/components/ProfilePanel.svelte';
	import ResumeEntry from '#lib/components/ResumeEntry.svelte';
	import ResumeSection from '#lib/components/ResumeSection.svelte';
	import ResumeTimeline from '#lib/components/ResumeTimeline.svelte';
	import TagList from '#lib/components/TagList.svelte';
	import { education, experience, hobbies, languages, projects, skills } from '#lib/resume.ts';

	// The page is either a card or a resume. Scrolling only picks the state, the morph between them
	// is a timed animation that always finishes.
	const RESUME_TOP = 80;

	let docked = $derived((scrollY.current ?? 0) > RESUME_TOP / 2);
	const progress = Tween.of(() => (docked ? 1 : 0), {
		duration: () => (prefersReducedMotion.current ? 0 : 700),
		easing: cubicInOut
	});

	// The hidden resume can still be reached with the keyboard, so reveal it on focus.
	const reveal = () => {
		if (!docked) window.scrollTo({ top: RESUME_TOP });
	};
</script>

<svelte:head>
	<title>Leonard Lesinski</title>
	<!-- Without JS, the card and the resume are simply stacked. -->
	<noscript>
		<style>
			#card {
				position: relative;
				height: 100svh;
			}
			#card > header {
				position: absolute;
			}
			#content {
				opacity: 1 !important;
				filter: none !important;
				pointer-events: auto;
			}
		</style>
	</noscript>
</svelte:head>

<div id="card" class="absolute inset-x-0 top-0 h-svh">
	<ProfilePanel progress={progress.current} />

	<a
		href="#resume"
		class="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center text-zinc-400 hover:text-zinc-200"
		style:opacity={Math.max(1 - progress.current * 5, 0)}
	>
		resume
		<ChevronDown class="size-6" aria-hidden="true" />
	</a>
</div>

<div
	id="content"
	class={['relative md:pl-88', !docked && 'pointer-events-none']}
	style:padding-top="{RESUME_TOP}px"
	style:opacity={Math.max(progress.current * 2 - 1, 0)}
	style:filter={progress.current === 1 ? undefined : `blur(${(1 - progress.current) * 16}px)`}
	onfocusin={reveal}
>
	<main
		id="resume"
		class="mx-auto flex min-h-svh max-w-240 flex-col gap-12 px-4 pt-28 md:px-12 md:pt-20"
	>
		<ResumeSection title="Experience">
			{#snippet icon()}<BuildingComplex class="size-7" aria-hidden="true" />{/snippet}
			<ResumeTimeline entries={experience} />
		</ResumeSection>

		<ResumeSection title="Education">
			{#snippet icon()}<GraduationCap class="size-7" aria-hidden="true" />{/snippet}
			{#each education as entry (entry.title)}<ResumeEntry {...entry} />{/each}
		</ResumeSection>

		<ResumeSection title="Projects">
			{#snippet icon()}<FolderGit class="size-7" aria-hidden="true" />{/snippet}
			<div class="grid gap-4 xl:grid-cols-2 xl:[&>:last-child:nth-child(odd)]:col-span-2">
				{#each projects as entry (entry.title)}<ResumeEntry {...entry} />{/each}
			</div>
		</ResumeSection>

		<ResumeSection title="Skills">
			{#snippet icon()}<CodeXml class="size-7" aria-hidden="true" />{/snippet}
			<TagList tags={skills} />
		</ResumeSection>

		<ResumeSection title="Languages">
			{#snippet icon()}<Languages class="size-7" aria-hidden="true" />{/snippet}
			<TagList tags={languages} />
		</ResumeSection>

		<ResumeSection title="Hobbies">
			{#snippet icon()}<Bike class="size-7" aria-hidden="true" />{/snippet}
			<TagList tags={hobbies} />
		</ResumeSection>

		<div class="mt-auto"><Footer /></div>
	</main>
</div>
