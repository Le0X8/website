import { onMount } from 'svelte';
import { cubicInOut } from 'svelte/easing';
import { on } from 'svelte/events';
import { prefersReducedMotion, Tween } from 'svelte/motion';
import { scrollY } from 'svelte/reactivity/window';

/** Where the resume starts, in px. Matches the top padding of #content. */
const RESUME_TOP = 80;
const DURATION = 700;
/** A break in the input that is long enough to count as the end of a scroll gesture. */
const PAUSE = 150;

/**
 * The home page is either a card or a resume. Scrolling only picks the state, the morph between them
 * is a timed animation that always finishes.
 */
export const createMorph = () => {
	// Until the first input, scrolling comes from loading the page. That must not be animated.
	let interacted = false;

	const docked = $derived((scrollY.current ?? 0) > RESUME_TOP / 2);
	const progress = Tween.of(() => (docked ? 1 : 0), {
		duration: () => (prefersReducedMotion.current || !interacted ? 0 : DURATION),
		easing: cubicInOut
	});

	// Scrolling down from the card stops at the top of the resume, no matter how far the input would
	// go. Further input is ignored until the morph is over, so nobody skips the start by accident.
	// Without an animation, that's only until the gesture ends.
	let holding = false;
	let holdStart = 0;
	let lastInput = 0;
	const hold = () => {
		const now = performance.now();
		if (!docked) {
			window.scrollTo({ top: RESUME_TOP, behavior: 'instant' });
			holding = true;
			holdStart = now;
		} else if (
			now - holdStart >= DURATION ||
			(prefersReducedMotion.current && now - lastInput > PAUSE)
		) {
			holding = false;
		}
		lastInput = now;
		return holding;
	};

	onMount(() => {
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
					if (event.deltaY > 0 && !event.ctrlKey && hold()) event.preventDefault();
				},
				{ passive: false }
			),
			on(window, 'keydown', (event) => {
				interact();
				if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
				if ([' ', 'ArrowDown', 'PageDown'].includes(event.key) && hold()) event.preventDefault();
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
					if (!touchHeld && event.touches[0].clientY < touchStart) touchHeld = hold();
					if (touchHeld) event.preventDefault();
				},
				{ passive: false }
			)
		];

		// The scroll position is restored shortly after mounting. If it isn't, show the card after all.
		const timeout = setTimeout(() => delete root.dataset.resume, 500);

		return () => {
			cleanup.forEach((off) => off());
			clearTimeout(timeout);
			delete root.dataset.smoothScroll;
			delete root.dataset.resume;
		};
	});

	$effect(() => {
		if (progress.current === 1) delete document.documentElement.dataset.resume;
	});

	$effect(() => {
		try {
			sessionStorage.setItem('docked', String(docked));
		} catch {
			// Storage is blocked. Reloading the page then starts with the card.
		}
	});

	return {
		get docked() {
			return docked;
		},
		/** 0 = card, 1 = resume. */
		get progress() {
			return progress.current;
		},
		/** The hidden resume can still be reached with the keyboard, so reveal it on focus. */
		reveal() {
			if (!docked) window.scrollTo({ top: RESUME_TOP });
		}
	};
};
