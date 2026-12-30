<script lang="ts">
	import BuildingComplex from '@lucide/svelte/icons/building-complex';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import CodeXml from '@lucide/svelte/icons/code-xml';
	import FolderGit from '@lucide/svelte/icons/folder-git-2';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import Bike from '@lucide/svelte/icons/bike';
	import Languages from '@lucide/svelte/icons/languages';
	import { onMount } from 'svelte';
	import { cubicInOut } from 'svelte/easing';
	import { on } from 'svelte/events';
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
	const MORPH_DURATION = 700;

	let mounted = $state(false);
	// Until the first input, scrolling comes from loading the page. That must not be animated.
	let interacted = false;

	let docked = $derived((scrollY.current ?? 0) > RESUME_TOP / 2);
	const progress = Tween.of(() => (docked ? 1 : 0), {
		duration: () => (prefersReducedMotion.current || !interacted ? 0 : MORPH_DURATION),
		easing: cubicInOut
	});

	// The hidden resume can still be reached with the keyboard, so reveal it on focus.
	const reveal = () => {
		if (!docked) window.scrollTo({ top: RESUME_TOP });
	};

	// Scrolling down from the card stops at the top of the resume, no matter how far the input would
	// go. Further input is ignored until the morph is over, so nobody skips the start by accident.
	let lockedUntil = 0;
	const holdAtTop = () => {
		if (!docked) {
			window.scrollTo({ top: RESUME_TOP, behavior: 'instant' });
			lockedUntil = performance.now() + MORPH_DURATION;
			return true;
		}
		return performance.now() < lockedUntil;
	};

	onMount(() => {
		mounted = true;

		const root = document.documentElement;
		const interact = () => {
			interacted = true;
			root.dataset.smoothScroll = '';
		};

		let touchStart = 0;
		let touchHeld = false;

		const cleanup = [
			on(window, 'pointerdown', interact),
			on(
				window,
				'wheel',
				(event) => {
					interact();
					if (event.deltaY > 0 && !event.ctrlKey && holdAtTop()) event.preventDefault();
				},
				{ passive: false }
			),
			on(window, 'keydown', (event) => {
				interact();
				if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
				if ([' ', 'ArrowDown', 'PageDown'].includes(event.key) && holdAtTop()) {
					event.preventDefault();
				}
			}),
			on(window, 'touchstart', (event) => {
				interact();
				touchStart = event.touches[0].clientY;
				touchHeld = false;
			}),
			on(
				window,
				'touchmove',
				(event) => {
					if (event.touches.length > 1 || !event.cancelable) return;
					// Hold the whole gesture, otherwise the page would keep its momentum.
					if (!touchHeld && event.touches[0].clientY < touchStart) touchHeld = holdAtTop();
					if (touchHeld) event.preventDefault();
				},
				{ passive: false }
			)
		];

		return () => {
			cleanup.forEach((off) => off());
			delete root.dataset.smoothScroll;
		};
	});
</script>

<svelte:head>
	<title>Leonard Lesinski</title>
	<!-- Prints the resume on a single A4 page. Everything is sized in rem, so this scales all of it. -->
	<style>
		@page {
			size: A4;
			margin: 0;
		}
		@media print {
			html {
				font-size: 12px;
			}
		}
	</style>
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
			#card > a {
				position: absolute;
			}
			#card.loading {
				visibility: visible !important;
			}
		</style>
	</noscript>
</svelte:head>

<div id="card" class={['absolute inset-x-0 top-0 h-svh', { loading: !mounted }]}>
	<ProfilePanel progress={progress.current} />

	<a
		href="#resume"
		inert={docked}
		class="fixed bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-zinc-400 hover:text-zinc-200 print:hidden [@media(height<28rem)]:bottom-1"
		style:opacity={Math.max(1 - progress.current * 5, 0)}
	>
		resume
		<ChevronDown class="size-6" aria-hidden="true" />
	</a>
</div>

<div
	id="content"
	class={['relative md:pl-88 print:pl-88', !docked && 'pointer-events-none']}
	style:padding-top="{RESUME_TOP}px"
	style:opacity={Math.max(progress.current * 2 - 1, 0)}
	style:filter={progress.current === 1 ? undefined : `blur(${(1 - progress.current) * 16}px)`}
	onfocusin={reveal}
>
	<main
		id="resume"
		class="mx-auto flex min-h-svh max-w-240 flex-col gap-12 px-4 pt-28 md:px-12 md:pt-20 print:min-h-0 print:gap-7 print:px-6 print:pt-8"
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
			<div
				class="grid gap-4 xl:grid-cols-2 print:grid-cols-2 print:gap-2 xl:[&>:last-child:nth-child(odd)]:col-span-2 print:[&>:last-child:nth-child(odd)]:col-span-2"
			>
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

		<div class="mt-auto print:hidden"><Footer /></div>
	</main>
</div>

<style>
	/* Always print the resume, even if the card is on screen. */
	@media print {
		#card {
			height: 297mm;
			visibility: visible !important;
		}

		#content {
			padding-top: 0 !important;
			opacity: 1 !important;
			filter: none !important;
		}
	}

	/* When a link to a heading is loaded, don't flash the card before the resume takes over. */
	:global(html:has(#content :target)) .loading {
		visibility: hidden;
	}
</style>
