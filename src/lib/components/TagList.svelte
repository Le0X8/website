<script lang="ts">
	interface Props {
		tags: string[];
	}

	let { tags }: Props = $props();
</script>

<ul class="flex flex-wrap gap-2">
	{#each tags as tag (tag)}
		<li class="bg-teal-700/33 px-2 py-0.5">{tag}</li>
	{/each}
</ul>
