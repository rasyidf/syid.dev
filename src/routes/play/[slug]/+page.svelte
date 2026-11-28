<script lang="ts">
	import { playBase, REPO } from '#lib/site.svelte.ts';
	let { data } = $props();
	const e = $derived(data.experiment);
</script>

<svelte:head>
	<title>{e.title} · Playground</title>
	<meta name="description" content={e.description} />
</svelte:head>

<main class="shell wide">
	<nav><a href="{playBase()}/">← Playground</a></nav>
	<header>
		<p class="eyebrow">{e.date}{#if e.tags?.length}{' · ' + e.tags.join(' · ')}{/if}</p>
		<h1>{e.title}</h1>
		<p class="lede">{e.description}</p>
	</header>

	<section class="stage">
		<data.component />
	</section>

	<footer class="site">
		<a href="{playBase()}/">← All experiments</a>
		<a href="{REPO}/tree/main/src/lib/experiments/{e.slug}">View source</a>
	</footer>
</main>

<style>
	nav a {
		font-size: 0.875rem;
		color: var(--muted);
		text-decoration: none;
	}
	nav a:hover {
		color: var(--text);
	}
	header {
		margin: 2rem 0 2rem;
	}
	.stage {
		min-height: 12rem;
	}
</style>
