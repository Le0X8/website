<script lang="ts">
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import Network from '@lucide/svelte/icons/network';
	import { siGithub, siX } from 'simple-icons';
	import { siLinkedin } from '#lib/icons.ts';
	import BrandIcon from './BrandIcon.svelte';
	import EmailLink from './EmailLink.svelte';
	import IconLink from './IconLink.svelte';

	interface Props {
		/** 0 = centered business card, 1 = docked sidebar (or top bar on small screens). */
		progress: number;
		/** Keeps the panel in the viewport. Off until hydration, so it can't cover the page without JS. */
		fixed: boolean;
	}

	let { progress, fixed }: Props = $props();

	const smoothstep = (from: number, to: number) => {
		const t = Math.min(Math.max((progress - from) / (to - from), 0), 1);
		return t * t * (3 - 2 * t);
	};

	// One axis moves before the other, so that the elements go around each other.
	let early = $derived(smoothstep(0, 0.6));
	let late = $derived(smoothstep(0.4, 1));

	const profiles = [
		{ icon: siGithub, label: 'GitHub', href: 'https://github.com/Le0X8' },
		{
			icon: siLinkedin,
			label: 'LinkedIn',
			href: 'https://linkedin.com/in/leonard-lesinski-6a60a91b4'
		},
		{ icon: siX, label: 'Twitter', href: 'https://x.com/le0_x8' }
	];
</script>

<header
	class={['panel z-10 text-zinc-50', fixed ? 'fixed' : 'absolute']}
	style:--early={early}
	style:--late={late}
>
	<div class="absolute inset-0 bg-black/33"></div>
	<div class="backdrop absolute inset-0 bg-teal-700"></div>

	<div class="item photo">
		<enhanced:img
			src="#lib/assets/profile.jpg?w=280;560;840"
			sizes="(width >= 48rem) 288px, 80px"
			alt=""
			class="size-full object-cover"
		/>
	</div>

	<div class="item name whitespace-nowrap">
		<h1 class="font-semibold">Leonard Lesinski</h1>
		<p>he/him</p>
	</div>

	<ul class="item roles space-y-1 text-lg whitespace-nowrap">
		<li class="flex items-center gap-2">
			<GraduationCap class="size-5 shrink-0" aria-hidden="true" /> Computer Science @ TU Dortmund
		</li>
		<li class="flex items-center gap-2">
			<Network class="size-5 shrink-0" aria-hidden="true" /> NOC @ Knipp
		</li>
	</ul>

	<ul class="text-lg">
		<li class="item contact" style:--column={0} style:--row={0} style:--index={0}>
			<EmailLink />
		</li>
		{#each profiles as { icon: brand, label, href }, i (href)}
			<li
				class="item contact"
				style:--column={(i + 1) % 2}
				style:--row={Math.floor((i + 1) / 2)}
				style:--index={i + 1}
			>
				<IconLink {href}>
					{#snippet icon()}<BrandIcon icon={brand} />{/snippet}
					{label}
				</IconLink>
			</li>
		{/each}
	</ul>
</header>

<style>
	/*
	 * Every element has a position in the card (--x0, --y0) and one in the docked panel (--x1, --y1).
	 * --px and --py move all of them between the two, one per axis. The defaults are for small
	 * screens, where the panel docks as a top bar.
	 */
	.panel {
		--px: var(--early);
		--py: var(--late);
		--card-width: min(100% - 1rem, 22rem);
		--card-height: 17.5rem;
		--dock-width: 100%;
		--dock-height: 4.5rem;

		width: calc((var(--card-width)) * (1 - var(--px)) + var(--dock-width) * var(--px));
		height: calc(var(--card-height) * (1 - var(--py)) + var(--dock-height) * var(--py));
		left: calc(50% * (1 - var(--px)));
		top: calc(50% * (1 - var(--py)));
		transform: translate(calc(-50% * (1 - var(--px))), calc(-50% * (1 - var(--py))));
		overflow: hidden;
	}

	.backdrop {
		opacity: var(--early);
	}

	.item {
		position: absolute;
		left: calc(var(--x0) * (1 - var(--px)) + var(--x1) * var(--px));
		top: calc(var(--y0) * (1 - var(--py)) + var(--y1) * var(--py));
	}

	.photo {
		--x0: 1.25rem;
		--y0: 1.25rem;
		--x1: 0.75rem;
		--y1: 0.75rem;
		--size0: 5rem;
		--size1: 3rem;

		width: calc(var(--size0) * (1 - var(--px)) + var(--size1) * var(--px));
		aspect-ratio: 1;
	}

	.name {
		--x0: 7.5rem;
		--y0: 1.5rem;
		--x1: 4.5rem;
		--y1: 0.5rem;
		--font0: min(1.75rem, 7.2vw);
		--font1: 1.375rem;

		line-height: 1.3;
	}

	.name h1 {
		font-size: calc(var(--font0) * (1 - var(--px)) + var(--font1) * var(--px));
	}

	.roles {
		--x0: 1.25rem;
		--y0: 7.5rem;
		--x1: 1.25rem;
		--y1: 5rem;

		opacity: calc(1 - 2 * var(--early));
	}

	.contact {
		--x0: calc(1.25rem + var(--column) * 11.5rem);
		--y0: calc(12.5rem + var(--row) * 2rem);
		--x1: calc(100% - 8.25rem + var(--index) * 2rem);
		--y1: 2.25rem;
	}

	.contact :global(.label) {
		opacity: calc(1 - 5 * var(--early));
		max-width: calc(12rem * (1 - var(--px)));
		overflow: hidden;
	}

	@media (width >= 48rem) {
		.panel {
			--px: var(--late);
			--py: var(--early);
			--card-width: 34rem;
			--card-height: 19rem;
			--dock-width: 22rem;
			--dock-height: 100%;
			/* Shrinks the docked photo on short screens, so the links below it stay visible. */
			--dock-photo: clamp(5rem, 100svh - 22rem, 18rem);
		}

		.photo {
			--x0: 2rem;
			--y0: 2rem;
			--x1: 2rem;
			--y1: 2rem;
			--size0: 9rem;
			--size1: var(--dock-photo);
		}

		.name {
			--x0: 13rem;
			--y0: 1.75rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 3rem);
			--font0: 2.5rem;
			--font1: 2.125rem;
		}

		.roles {
			--x0: 13rem;
			--y0: 7rem;
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 8rem);

			opacity: 1;
		}

		.contact {
			--x0: calc(2rem + var(--column) * 15rem);
			--y0: calc(13rem + var(--row) * 2rem);
			--x1: 2rem;
			--y1: calc(var(--dock-photo) + 13rem + var(--index) * 2rem);
		}

		.contact :global(.label) {
			opacity: 1;
			max-width: none;
		}
	}
</style>
