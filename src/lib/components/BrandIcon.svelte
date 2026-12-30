<script lang="ts">
	import type { SimpleIcon } from 'simple-icons';

	interface Props {
		icon: Pick<SimpleIcon, 'title' | 'path'>;
	}

	let { icon }: Props = $props();
</script>

<svg viewBox="0 0 24 24" fill="currentColor" role="img" class="size-5 shrink-0">
	<title>{icon.title}</title>
	<path d={icon.path} />
</svg>
