<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import EmailLink from '#lib/components/EmailLink.svelte';
	import ExternalLink from '#lib/components/ExternalLink.svelte';
</script>

<svelte:head>
	<title>Leonard Lesinski</title>
</svelte:head>

<div class={['flex', 'gap-8']}>
	<aside class={['flex flex-col', 'max-w-70']}>
		<enhanced:img
			src="#lib/assets/profile.jpg?w=280;560;840"
			sizes="280px"
			alt=""
			class={['rounded-2xl']}
		/>
	</aside>
	<Card as="article" class={['max-w-240', 'grow', 'flex flex-col']}>
		<h1 class={['text-5xl', 'font-semibold']}>Leonard Lesinski</h1>
		<h2 class={['text-zinc-500']}>he/him</h2>

		<ul class={['my-3', 'text-lg']}>
			<li>Computer Science @ TU Dortmund</li>
			<li>NOC @ Knipp</li>
		</ul>

		<div class={['grow']}></div>

		<ul class={['pb-2', 'text-lg']}>
			<li><b class="font-bold">Mail</b>: <EmailLink /></li>
			<li>
				<ExternalLink href="https://github.com/Le0X8" class="mr-1">GitHub</ExternalLink> |
				<ExternalLink href="https://linkedin.com/in/leonard-lesinski-6a60a91b4" class="mx-1">
					LinkedIn
				</ExternalLink>
				|
				<ExternalLink href="https://x.com/le0_x8" class="ml-1">Twitter</ExternalLink>
			</li>
		</ul>
	</Card>
</div>

<Card class="font-mono">
	<span class={['text-lime-600']}>leonard@lesinski</span>:<span class={['text-sky-600']}> ~ </span>$
	curl -L les.in.ski
</Card>

<Card>
	<h2>Projects</h2>
</Card>
