<script lang="ts">
	import type { Snippet } from 'svelte';
	import BuildingComplex from '@lucide/svelte/icons/building-complex';
	import Globe from '@lucide/svelte/icons/globe';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import Mail from '@lucide/svelte/icons/mail';
	import { siGithub, siMatrix, siTelegram } from 'simple-icons';
	import { siLinkedin } from '#lib/icons.ts';
	import { accounts, bio, jobLine, name, pronouns, site, studyLine } from '#lib/profile.ts';
	import type { EmailLink } from '#lib/types.ts';
	import BrandIcon from './BrandIcon.svelte';
	import Email from './Email.svelte';
	import IconLink from './IconLink.svelte';
	import Photo from './Photo.svelte';

	interface Props {
		/** 0 = centered business card, 1 = docked sidebar (or top bar on small screens). */
		progress: number;
	}

	let { progress }: Props = $props();

	const links = [
		{ icon: siMatrix, ...accounts.matrix },
		{ icon: siGithub, ...accounts.github },
		{ icon: siLinkedin, ...accounts.linkedin },
		{ icon: siTelegram, ...accounts.telegram }
	];

	/*
	 * The card and the dock are two ordinary layouts, and only one of them is visible at rest. During
	 * the morph, a separate box and photo glide between the measured positions of both, while the text
	 * of one layout blurs out and the text of the other one blurs in.
	 */
	let card = $state<HTMLElement>();
	let cardPhoto = $state<HTMLElement>();
	let dock = $state<HTMLElement>();
	let dockPhoto = $state<HTMLElement>();

	let phase = $derived(progress === 0 ? 'card' : progress === 1 ? 'dock' : 'morph');

	let rects = $derived.by(() => {
		if (phase !== 'morph' || !card || !cardPhoto || !dock || !dockPhoto) return;
		return {
			card: card.getBoundingClientRect(),
			cardPhoto: cardPhoto.getBoundingClientRect(),
			dock: dock.getBoundingClientRect(),
			dockPhoto: dockPhoto.getBoundingClientRect()
		};
	});

	const mix = (from: DOMRect, to: DOMRect) => {
		const at = (key: 'x' | 'y' | 'width' | 'height') =>
			from[key] + (to[key] - from[key]) * progress;
		return { x: at('x'), y: at('y'), width: at('width'), height: at('height') };
	};
	let box = $derived(rects && mix(rects.card, rects.dock));
	let photo = $derived(rects && mix(rects.cardPhoto, rects.dockPhoto));

	const place = (rect?: { x: number; y: number }) => rect && `translate(${rect.x}px, ${rect.y}px)`;

	// The text is sharp at both ends and gone halfway. It sticks to the corner of the moving box.
	let clarity = $derived(Math.abs(progress * 2 - 1));
	const text = (visible: boolean, own?: DOMRect) => {
		if (!box || !own) return;
		return {
			opacity: visible ? Math.max((clarity - 0.25) / 0.75, 0) : 0,
			filter: `blur(${(1 - clarity) * 10}px)`,
			transform: place({ x: box.x - own.x, y: box.y - own.y })
		};
	};
	// Hides text that would stick out of the moving box.
	const clip = (own?: DOMRect) =>
		box &&
		own &&
		`inset(${box.y - own.y}px ${own.right - box.x - box.width}px ${own.bottom - box.y - box.height}px ${box.x - own.x}px)`;

	let cardText = $derived(text(progress < 0.5, rects?.card));
	let dockText = $derived.by(() => {
		const style = text(progress > 0.5, rects?.dock);
		if (!style || !rects || !box || !photo) return;
		// Next to or below the photo, which is still larger than it will be in the end.
		const { dock, dockPhoto } = rects;
		const beside = dock.width > dock.height;
		style.transform = place({
			x: beside ? photo.x + photo.width - dockPhoto.right : box.x - dock.x,
			y: beside ? box.y - dock.y : photo.y + photo.height - dockPhoto.bottom
		});
		return style;
	});
</script>

<header
	class="pointer-events-none fixed inset-0 z-10 text-zinc-50 print:absolute print:h-[297mm]"
	data-phase={phase}
>
	<div
		class="ghost absolute top-0 left-0 bg-black/33"
		style:width={box && `${box.width}px`}
		style:height={box && `${box.height}px`}
		style:transform={place(box)}
	>
		<div class="size-full bg-teal-700" style:opacity={rects && Math.min(progress * 1.6, 1)}></div>
	</div>

	<div class="card absolute inset-x-0 top-0 grid h-svh place-items-center">
		<div
			bind:this={card}
			style:clip-path={clip(rects?.card)}
			class="surface pointer-events-auto flex max-h-[calc(100svh-10rem)] w-[min(100vw-2rem,22rem)] flex-col gap-4 bg-black/33 p-5 side:max-h-none side:w-[min(100vw-2rem,44rem)] side:flex-row side:gap-8 side:p-8 short:max-h-none short:w-[min(100vw-1rem,26rem)] short:flex-row short:p-4"
		>
			<div
				bind:this={cardPhoto}
				class="photo relative aspect-square min-h-28 w-full side:size-60 side:shrink-0 short:aspect-auto short:w-28 short:shrink-0"
			>
				<Photo />
			</div>

			<div
				class="flex min-w-0 shrink-0 flex-col side:shrink side:grow short:grow"
				style:opacity={cardText?.opacity}
				style:filter={cardText?.filter}
				style:transform={cardText?.transform}
			>
				<h1
					class="-mt-1 text-[2.125rem]/[1.3] font-semibold whitespace-nowrap side:-mt-2 side:text-[2.75rem]/[1.3] short:text-3xl"
				>
					{name}
				</h1>
				<p class="text-zinc-400">{pronouns}</p>

				<ul class="mt-2 text-[1.0625rem]/7 whitespace-nowrap side:mt-4 side:text-lg/7">
					{#each bio as item (item)}
						<li class="flex gap-2 before:content-['–']">{item}</li>
					{/each}
				</ul>

				<div
					class="mt-3 flex items-center justify-between border-t border-zinc-50/20 pt-2 side:mt-auto side:pt-4 side:text-lg"
				>
					<Email>
						{#snippet children({ href, text }: EmailLink)}
							<a {href} rel="external" class="py-1 whitespace-nowrap hover:underline">
								{@render text()}
							</a>
						{/snippet}
					</Email>
					<ul class="-mr-1.5 flex side:-mr-2">
						{#each links as { icon: brand, href } (href)}
							<li>
								<IconLink {href} class="size-8 justify-center side:size-9">
									{#snippet icon()}<BrandIcon icon={brand} />{/snippet}
								</IconLink>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</div>

	{#snippet dockLink(href: string | undefined, icon: Snippet, label: Snippet)}
		<IconLink
			{href}
			{icon}
			class="h-10 w-[min(2.5rem,11.25vw)] justify-center side:h-8 side:w-auto side:justify-start side:gap-2"
			children={label}
		/>
	{/snippet}

	<div
		bind:this={dock}
		style:clip-path={clip(rects?.dock)}
		class="dock surface pointer-events-auto absolute inset-x-0 top-0 flex h-20 items-center gap-3 bg-teal-700 px-3 side:right-auto side:bottom-0 side:h-auto side:w-88 side:flex-col side:items-stretch side:gap-5 side:p-8"
	>
		<div
			bind:this={dockPhoto}
			class="photo relative size-14 shrink-0 side:aspect-square side:h-auto side:min-h-20 side:w-full side:shrink"
		>
			<Photo />
		</div>

		<div
			class="shrink-0 grow basis-0 side:grow-0 side:basis-auto"
			style:opacity={dockText?.opacity}
			style:filter={dockText?.filter}
			style:transform={dockText?.transform}
		>
			<h1 class="text-[1.375rem]/[1.2] font-semibold whitespace-nowrap side:text-[2.125rem]/[1.3]">
				{name}
			</h1>

			<div class="flex items-center justify-between side:block">
				<p class="italic">{pronouns}</p>

				<ul class="mt-4 hidden space-y-1 text-lg whitespace-nowrap side:block">
					<li class="flex items-center gap-2">
						<GraduationCap class="size-5 shrink-0" aria-hidden="true" />{studyLine}
					</li>
					<li class="flex items-center gap-2">
						<BuildingComplex class="size-5 shrink-0" aria-hidden="true" />{jobLine}
					</li>
				</ul>

				<ul
					class="-mr-2.5 flex side:mt-3 side:mr-0 side:block side:border-t side:border-zinc-50/20 side:pt-2 side:text-lg"
				>
					<!-- Only useful on paper. -->
					<li class="hidden print:block">
						{#snippet globe()}<Globe class="size-5 shrink-0" aria-hidden="true" />{/snippet}
						{#snippet address()}{site}{/snippet}
						{@render dockLink(site, globe, address)}
					</li>
					<li>
						<Email>
							{#snippet children({ href, text }: EmailLink)}
								{#snippet mail()}<Mail class="size-5 shrink-0" aria-hidden="true" />{/snippet}
								{@render dockLink(href, mail, text)}
							{/snippet}
						</Email>
					</li>
					{#each links as { icon: brand, href, handle } (href)}
						<li>
							{#snippet logo()}<BrandIcon icon={brand} />{/snippet}
							{#snippet label()}{handle}{/snippet}
							{@render dockLink(href, logo, label)}
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>

	<div
		class="ghost absolute top-0 left-0"
		style:width={photo && `${photo.width}px`}
		style:height={photo && `${photo.height}px`}
		style:transform={place(photo)}
	>
		<Photo />
	</div>
</header>

<style>
	[data-phase='card'] .dock,
	[data-phase='dock'] .card,
	:not([data-phase='morph']) > .ghost,
	[data-phase='morph'] .photo {
		visibility: hidden;
	}

	[data-phase='morph'] .surface {
		background: none;
		pointer-events: none;
	}

	/* The inline script in app.html found out that the page starts with the resume. */
	:global(html[data-resume]) .card {
		visibility: hidden;
	}

	:global(html[data-resume]) header .dock {
		visibility: visible;
	}

	/* Paper always gets the sidebar. */
	@media print {
		.card,
		header > .ghost {
			display: none;
		}

		header .dock,
		header .dock .photo {
			visibility: visible !important;
		}

		header .dock {
			clip-path: none !important;
			background: var(--color-teal-700) !important;
		}

		.dock > div {
			opacity: 1 !important;
			filter: none !important;
			transform: none !important;
		}
	}

	/* Without JS, the card scrolls away with the page. */
	@media screen and (scripting: none) {
		header {
			position: absolute;
		}
	}
</style>
