<script lang="ts">
	import type { SimpleIcon } from 'simple-icons';

	interface Props {
		icon: Pick<SimpleIcon, 'path'>;
	}

	let { icon }: Props = $props();
</script>

<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-5 shrink-0">
	<path d={icon.path} />
</svg>
