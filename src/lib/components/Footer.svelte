<script lang="ts">
	import { resolve } from '$app/paths';
	import { name } from '#lib/profile.ts';
</script>

<footer lang="en-US" class="flex flex-wrap justify-between gap-x-8 py-4">
	<span>(c) 2021-2027 {name}</span>
	<span class="text-zinc-400">
		<a href={resolve('/legal/imprint')} class="hover:underline">Imprint</a> |
		<a href={resolve('/legal/privacy')} class="hover:underline">Privacy Policy</a>
	</span>
</footer>
