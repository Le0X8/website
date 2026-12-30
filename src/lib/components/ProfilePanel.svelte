<script lang="ts">
	import BuildingComplex from '@lucide/svelte/icons/building-complex';
	import Globe from '@lucide/svelte/icons/globe';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import { siGithub, siMatrix, siTelegram } from 'simple-icons';
	import { siLinkedin } from '#lib/icons.ts';
	import BrandIcon from './BrandIcon.svelte';
	import EmailLink from './EmailLink.svelte';
	import IconLink from './IconLink.svelte';

	interface Props {
		/** 0 = centered business card, 1 = docked sidebar (or top bar on small screens). */
		progress: number;
	}

	let { progress }: Props = $props();

	// 1 at both ends, 0 halfway. The text blurs and fades out while it changes places, which hides
	// that its paths cross the photo.
	let clarity = $derived(Math.abs(progress * 2 - 1));
	let morphing = $derived(progress > 0 && progress < 1);

	const profiles = [
		{
			icon: siMatrix,
			handle: 'leonard:les.in.ski',
			href: 'https://matrix.to/#/@leonard:les.in.ski'
		},
		{ icon: siGithub, handle: 'Le0X8', href: 'https://github.com/Le0X8' },
		{
			icon: siLinkedin,
			handle: 'leonard-lesinski',
			href: 'https://linkedin.com/in/leonard-lesinski'
		},
		{ icon: siTelegram, handle: 'le0_x8', href: 'https://t.me/le0_x8' }
	];
</script>

<header
	class={['panel fixed z-10 text-zinc-50', { morphing }]}
	style:--p={progress}
	style:--clarity={clarity}
>
	<div class="absolute inset-0 bg-black/33"></div>
	<div class="backdrop absolute inset-0 bg-teal-700"></div>

	<div class="item photo">
		<enhanced:img
			src="#lib/assets/profile.jpg?w=280;560;840"
			sizes="(width >= 48rem) 288px, 208px"
			alt=""
			class="size-full object-cover"
		/>
	</div>

	<div class="item name whitespace-nowrap">
		<h1 class="font-semibold">Leonard Lesinski</h1>
		<p class="pronouns">he/him</p>
	</div>

	<ul class="item bio whitespace-nowrap">
		<li>studying Computer Science</li>
		<li>Network Administrator at Knipp</li>
		<li>self-hoster</li>
	</ul>

	<ul class="item roles space-y-1 text-lg">
		<li class="flex gap-2">
			<GraduationCap class="mt-1 size-5 shrink-0" aria-hidden="true" />
			<span class="text-balance">Computer Science at TU Dortmund</span>
		</li>
		<li class="flex gap-2">
			<BuildingComplex class="mt-1 size-5 shrink-0" aria-hidden="true" />
			<span class="text-balance">Network Administrator at Knipp</span>
		</li>
	</ul>

	<div class="item divider border-t border-zinc-50/20"></div>

	<ul class="md:text-lg print:text-lg">
		<!-- Only useful on paper. -->
		<li class="item contact social hidden print:block" style:--index={-1}>
			<IconLink href="https://les.in.ski">
				{#snippet icon()}<Globe class="size-5 shrink-0" aria-hidden="true" />{/snippet}
				https://les.in.ski
			</IconLink>
		</li>
		<li class="item contact" style:--index={0}>
			<EmailLink />
		</li>
		{#each profiles as { icon: brand, handle, href }, i (href)}
			<li class="item contact social" style:--index={i + 1}>
				<IconLink {href}>
					{#snippet icon()}<BrandIcon icon={brand} />{/snippet}
					{handle}
				</IconLink>
			</li>
		{/each}
	</ul>
</header>

<style>
	/*
	 * Every element has a position in the card (--x0, --y0) and one in the docked panel (--x1, --y1).
	 * --p moves all of them between the two. The defaults are for small screens, where the panel
	 * docks as a top bar, and the card is vertical.
	 */
	.panel {
		--text-opacity: clamp(0, (var(--clarity) - 0.25) / 0.75, 1);
		--card-width: min(100vw - 2rem, 22rem);
		--card-padding: 1.25rem;
		--card-photo: calc(var(--card-width) - 2 * var(--card-padding));
		/* Leaves room for the text below the photo and for the link below the card. */
		--card-photo-height: clamp(7rem, 100svh - 26.25rem, var(--card-photo));
		--card-height: calc(var(--card-photo-height) + 16.25rem);
		/* Top left corner of the text. */
		--card-text: var(--card-padding);
		--card-text-top: calc(var(--card-photo-height) + 2rem);
		--dock-width: 100%;
		--dock-height: 4.5rem;

		width: calc((var(--card-width)) * (1 - var(--p)) + var(--dock-width) * var(--p));
		height: calc(var(--card-height) * (1 - var(--p)) + var(--dock-height) * var(--p));
		left: calc(50% * (1 - var(--p)));
		top: calc(50% * (1 - var(--p)));
		transform: translate(calc(-50% * (1 - var(--p))), calc(-50% * (1 - var(--p))));
		overflow: hidden;
		container-type: size;
	}

	.backdrop {
		opacity: calc(var(--p) * 1.6);
	}

	.item {
		position: absolute;
		left: 0;
		top: 0;
		opacity: var(--text-opacity);
		/* Unlike left and top, transforms aren't rounded to whole pixels, so the text doesn't jitter. */
		transform: translate(
			calc(var(--x0) * (1 - var(--p)) + var(--x1) * var(--p)),
			calc(var(--y0) * (1 - var(--p)) + var(--y1) * var(--p))
		);
	}

	.morphing .item {
		will-change: transform, filter, opacity;
	}

	.morphing .item:not(.photo) {
		filter: blur(calc((1 - var(--clarity)) * 10px));
	}

	.photo {
		--x0: var(--card-padding);
		--y0: var(--card-padding);
		--x1: 0.75rem;
		--y1: 0.75rem;
		--width0: var(--card-photo);
		--height0: var(--card-photo-height);
		--size1: 3rem;

		width: calc(var(--width0) * (1 - var(--p)) + var(--size1) * var(--p));
		height: calc(var(--height0) * (1 - var(--p)) + var(--size1) * var(--p));
		opacity: 1;
	}

	.name {
		--x0: var(--card-text);
		--y0: var(--card-text-top);
		--x1: 4.5rem;
		--y1: 0.5rem;
		--font0: 2.125rem;
		--font1: 1.375rem;

		line-height: 1.3;
	}

	.name h1 {
		font-size: calc(var(--font0) * (1 - var(--p)) + var(--font1) * var(--p));
	}

	/* Less muted on teal, where the contrast is lower. */
	.pronouns {
		opacity: calc(0.65 + 0.2 * var(--p));
	}

	/* The card has a bio, the sidebar lists the roles instead. The top bar has room for neither. */
	.bio {
		--x0: var(--card-text);
		--y0: calc(var(--card-text-top) + 4.5rem);
		--x1: 1.25rem;
		--y1: 5rem;

		font-size: 1.0625rem;
		line-height: 1.75rem;
		width: calc(var(--card-width) - var(--card-text) - var(--card-padding));
		opacity: calc((1 - 2 * var(--p)) * var(--text-opacity));
	}

	.bio li {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.bio li::before {
		content: '–';
	}

	.roles {
		display: none;
	}

	.divider {
		--x0: var(--card-text);
		--y0: calc(var(--card-text-top) + 10.5rem);
		--x1: 1.25rem;
		--y1: 5rem;

		width: calc(var(--card-width) - var(--card-text) - var(--card-padding));
		opacity: calc((1 - 2 * var(--p)) * var(--text-opacity));
	}

	/* The mail icon only exists in the docked panel. In the card, the address takes its place. */
	.contact:not(.social) :global(svg) {
		margin-left: calc(-1.75rem * (1 - var(--p)));
		opacity: var(--p);
	}

	.contact {
		--x0: var(--card-text);
		--y0: calc(var(--card-text-top) + 11.25rem);
		--x1: calc(100cqw - 9.5rem + var(--index) * 1.875rem);
		--y1: 2.25rem;
	}

	.social {
		/* Same line as the email address, aligned to the right edge. */
		--x0: calc(var(--card-width) - var(--card-padding) - 1.25rem - (4 - var(--index)) * 2rem);
	}

	.contact :global(.label) {
		opacity: calc(1 - 2 * var(--p));
		max-width: calc(12rem * (1 - var(--p)));
		overflow: hidden;
	}

	.social :global(.label) {
		opacity: 0;
		max-width: 0;
	}

	/* Phones in landscape are too short for the vertical card, so the photo goes to the side. */
	@media (height < 34rem) {
		.panel {
			--card-width: min(100vw - 1rem, 26rem);
			--card-padding: 1rem;
			--card-height: 16rem;
			--card-photo: min(7rem, 27vw);
			--card-photo-height: 14rem;
			--card-text: calc(var(--card-photo) + 2rem);
			--card-text-top: 0.75rem;
		}

		.name {
			--font0: min(1.7rem, 7vw);
		}

		.bio {
			--y0: 4.5rem;

			font-size: min(1rem, 3.7vw);
		}

		.divider {
			--y0: 10.625rem;
		}

		.contact {
			--y0: 11.125rem;
		}

		.social {
			--x0: calc(var(--card-text) + (var(--index) - 1) * 2.25rem);
			--y0: 13.5rem;
		}
	}

	@media (width >= 48rem), print {
		.panel {
			--card-width: min(100vw - 2rem, 44rem);
			--card-height: 19rem;
			--card-photo: 15rem;
			--card-text: 19rem;
			--dock-width: 22rem;
			--dock-height: 100%;
			/* Shrinks the docked photo on short screens, so the links below it stay visible. */
			--dock-photo: clamp(5rem, 100svh - 24rem, 18rem);
		}

		.photo {
			--x0: 2rem;
			--y0: 2rem;
			--x1: 2rem;
			--y1: 2rem;
			--height0: var(--card-photo);
			--size1: var(--dock-photo);
		}

		.name {
			--y0: 1.5rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 3rem);
			--font0: 2.75rem;
			--font1: 2.125rem;
		}

		.bio {
			--y0: 7.25rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 8rem);

			font-size: 1.125rem;
			width: calc(var(--card-width) - var(--card-text) - 2rem);
		}

		.roles {
			--x0: var(--card-text);
			--y0: 7.25rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 8rem);

			display: block;
			width: 18rem;
			opacity: calc((2 * var(--p) - 1) * var(--text-opacity));
		}

		.divider {
			--y0: 14rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 12.375rem);

			width: calc(
				(var(--card-width) - var(--card-text) - 2rem) * (1 - var(--p)) + 18rem * var(--p)
			);
			opacity: var(--text-opacity);
		}

		.contact {
			--y0: 15.25rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 13rem + (var(--index) + var(--index-offset, 0)) * 2rem);
		}

		/* Same line as the email address, aligned to the right edge. */
		.social {
			--x0: calc(var(--card-width) - 3.25rem - (4 - var(--index)) * 2.25rem);
			--y0: 15.25rem;
		}

		.contact :global(.label) {
			opacity: 1;
			max-width: none;
		}

		.social :global(.label) {
			opacity: var(--p);
			max-width: calc(16rem * var(--p));
		}
	}

	/* Paper always gets the sidebar. The website comes first, which moves the other links down. */
	@media print {
		.panel {
			--p: 1 !important;
			--clarity: 1 !important;
			--index-offset: 1;
			--dock-photo: 18rem;

			position: absolute;
		}

		.morphing .item {
			filter: none !important;
		}
	}
</style>
