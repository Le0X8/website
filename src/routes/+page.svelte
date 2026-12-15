<script lang="ts">
	import profile from '#lib/assets/profile.jpg';
	import { onMount } from 'svelte';

	onMount(() => {
		const redacted = '3v.2V.0T.1G.7y.5m.4b.6F.dX.eM.cZ.fu.8Z.9E.bM.aB.ju.hW.ga.i4.np.kc.l2.mt'; // btoa('<email>').split('').map((c,i)=>i.toString(36)+c).sort(()=>Math.random()-.5).join('.')
		const decoded = atob(
			redacted
				.split('.')
				.sort((a, b) => a[0].localeCompare(b[0]))
				.map((c) => c.slice(1))
				.join('')
		);

		const link = document.querySelector('a[href="about:blank"]')!;
		link.setAttribute('href', 'mailto:' + decoded);
		link.innerHTML = decoded;
	});
</script>

<div class={['flex', 'gap-8']}>
	<aside class={['flex flex-col', 'max-w-70']}>
		<enhanced:img src={profile} alt="" class={['rounded-2xl']} />
	</aside>
	<article
		class={['bg-black/33', 'rounded-2xl', 'px-6 py-4', 'max-w-240', 'grow', 'flex flex-col']}
	>
		<h1 class={['text-5xl', 'font-semibold']}>Leonard Lesinski</h1>
		<h2 class={['text-zinc-500']}>he/him</h2>

		<ul class={['my-3', 'text-lg']}>
			<li>Computer Science @ TU Dortmund</li>
			<li>NOC @ Knipp</li>
		</ul>

		<div class={['grow']}></div>

		<ul class={['pb-2', 'text-lg']}>
			<li><b class="font-bold">Mail</b>: <a href="about:blank">please wait...</a></li>
			<li>
				<a href="https://github.com/Le0X8" class={['mr-1', 'underline']}>GitHub</a> |
				<a href="https://linkedin.com/in/leonard-lesinski-6a60a91b4" class={['mx-1', 'underline']}>
					LinkedIn
				</a>
				|
				<a href="https://x.com/le0_x8" class={['ml-1', 'underline']}>Twitter</a>
			</li>
		</ul>
	</article>
</div>

<div class={['bg-black/33', 'rounded-2xl', 'px-6 py-4', 'font-mono']}>
	<span class={['text-lime-600']}>leonard@lesinski</span>:<span class={['text-sky-600']}> ~ </span>$
	curl -L les.in.ski
</div>

<div class={['bg-black/33', 'rounded-2xl', 'px-6 py-4']}>
	<h2>Projects</h2>
</div>
