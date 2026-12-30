<script lang="ts">
	interface Props {
		id: string;
		title: string;
	}

	let { id, title }: Props = $props();
</script>

<!-- Shows up when hovering the heading (a `group`), and is always visible on touch screens. -->
<a
	href="#{id}"
	aria-label="Link to {title}"
	class="font-normal text-zinc-500 opacity-0 group-hover:opacity-100 hover:text-zinc-200 focus-visible:opacity-100 print:hidden pointer-coarse:opacity-100 pointer-fine:absolute pointer-fine:pl-1"
>
	#
</a>
