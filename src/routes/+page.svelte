<script lang="ts">
	import BuildingComplex from '@lucide/svelte/icons/building-complex';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import CodeXml from '@lucide/svelte/icons/code-xml';
	import FolderGit from '@lucide/svelte/icons/folder-git-2';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import Bike from '@lucide/svelte/icons/bike';
	import Footer from '#lib/components/Footer.svelte';
	import ProfilePanel from '#lib/components/ProfilePanel.svelte';
	import ResumeEntry from '#lib/components/ResumeEntry.svelte';
	import ResumeSection from '#lib/components/ResumeSection.svelte';
	import ResumeTimeline from '#lib/components/ResumeTimeline.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import TagList from '#lib/components/TagList.svelte';
	import { createMorph } from '#lib/morph.svelte.ts';
	import { education, experience, hobbies, projects, skills } from '#lib/resume.ts';
	import printStyles from './print.css?url';

	const morph = createMorph();
	let morphing = $derived(morph.progress > 0 && morph.progress < 1);
</script>

<Seo />

<svelte:head>
	<link rel="stylesheet" href={printStyles} media="print" />
</svelte:head>

<div id="card">
	<ProfilePanel progress={morph.progress} />

	<nav aria-label="Resume">
		<a
			href="#resume"
			inert={morph.docked}
			class={[
				'hint fixed bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-zinc-400 hover:text-zinc-200 print:hidden short:bottom-1',
				{ 'opacity-0': morph.progress === 1 }
			]}
			style:opacity={morphing ? Math.max(1 - morph.progress * 5, 0) : undefined}
		>
			resume
			<ChevronDown class="size-6" aria-hidden="true" />
		</a>
	</nav>
</div>

<div
	id="content"
	class={[
		'relative pt-[80px] side:pl-88',
		{ 'pointer-events-none': !morph.docked, 'opacity-0': morph.progress === 0 }
	]}
	style:opacity={morphing ? Math.max(morph.progress * 2 - 1, 0) : undefined}
	style:filter={morphing ? `blur(${(1 - morph.progress) * 16}px)` : undefined}
	onfocusin={() => morph.reveal()}
>
	<main
		id="resume"
		class="mx-auto flex min-h-svh max-w-240 flex-col gap-12 px-4 pt-28 md:px-12 md:pt-20 print:min-h-0 print:gap-6 print:px-6 print:pt-8"
	>
		<ResumeSection id="experience" title="Experience">
			{#snippet icon()}<BuildingComplex class="size-7" aria-hidden="true" />{/snippet}
			<ResumeTimeline entries={experience} />
		</ResumeSection>

		<ResumeSection id="education" title="Education">
			{#snippet icon()}<GraduationCap class="size-7" aria-hidden="true" />{/snippet}
			{#each education as entry (entry.id)}<ResumeEntry {...entry} />{/each}
		</ResumeSection>

		<ResumeSection id="projects" title="Projects">
			{#snippet icon()}<FolderGit class="size-7" aria-hidden="true" />{/snippet}
			<div
				class="grid gap-4 xl:grid-cols-2 print:grid-cols-2 print:gap-2 xl:[&>:last-child:nth-child(odd)]:col-span-2 print:[&>:last-child:nth-child(odd)]:col-span-2"
			>
				{#each projects as entry (entry.id)}<ResumeEntry {...entry} />{/each}
			</div>
		</ResumeSection>

		<ResumeSection id="skills" title="Skills">
			{#snippet icon()}<CodeXml class="size-7" aria-hidden="true" />{/snippet}
			<dl class="space-y-3 print:space-y-1">
				{#each skills as { group, tags } (group)}
					<div class="flex flex-col gap-x-4 gap-y-1 sm:flex-row print:flex-row">
						<dt
							class="w-28 shrink-0 text-lg/7 text-zinc-400 print:w-20 print:text-base print:text-zinc-600"
						>
							{group}
						</dt>
						<dd><TagList {tags} /></dd>
					</div>
				{/each}
			</dl>
		</ResumeSection>

		<ResumeSection id="hobbies" title="Hobbies">
			{#snippet icon()}<Bike class="size-7" aria-hidden="true" />{/snippet}
			<TagList tags={hobbies} />
		</ResumeSection>

		<div class="mt-auto print:hidden"><Footer /></div>
	</main>
</div>

<style>
	:global(html[data-resume]) .hint {
		visibility: hidden;
	}

	:global(html[data-resume='linked']) #content {
		opacity: 1;
	}

	/* Without JS, the card and the resume are simply stacked. */
	@media (scripting: none) {
		#card {
			position: relative;
			height: 100svh;
		}

		.hint {
			position: absolute;
		}

		#content {
			opacity: 1;
			pointer-events: auto;
		}
	}
</style>
