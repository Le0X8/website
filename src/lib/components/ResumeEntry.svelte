<script lang="ts">
	interface Props {
		title: string;
		organization: string;
	}

	let { title, organization }: Props = $props();
</script>

<article class="bg-black/33 px-6 py-4">
	<h3 class="text-2xl font-semibold">{title}</h3>
	<p class="text-lg text-zinc-400">{organization}</p>
</article>
