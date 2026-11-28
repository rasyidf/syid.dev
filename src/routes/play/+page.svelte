<script lang="ts">
	import { playBase, REPO } from '#lib/site.svelte.ts';
	let { data } = $props();
	const fmt = (d: string) =>
		new Date(d + 'T00:00:00Z').toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
</script>

<svelte:head>
	<title>Playground · syid.dev</title>
	<meta name="description" content="UI experiments and motion studies by Muhammad Fahmi Rasyid." />
</svelte:head>

<main class="shell wide">
	<p class="eyebrow">play.syid.dev</p>
	<h1>Playground</h1>
	<p class="lede">
		Small UI experiments, motion studies and ideas that aren't products yet. Built with Svelte, by
		<a href="https://rasyid.dev">Rasyid</a>.
	</p>

	{#if data.experiments.length}
		<ul class="grid">
			{#each data.experiments as e (e.slug)}
				<li>
					<a href="{playBase()}/{e.slug}">
						<span class="meta">
							<span>{fmt(e.date)}</span>
							{#if e.tags?.length}<span>{e.tags.join(' · ')}</span>{/if}
						</span>
						<strong>{e.title}</strong>
						<span class="desc">{e.description}</span>
						<span class="open">Open <span aria-hidden="true">→</span></span>
					</a>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="empty">No experiments yet.</p>
	{/if}

	<footer class="site">
		<a href="https://syid.dev">← syid.dev</a>
		<a href={REPO + '/tree/main/src/lib/experiments'}>source</a>
	</footer>
</main>

<style>
	.lede a {
		text-underline-offset: 3px;
		text-decoration-color: var(--line);
	}
	.grid {
		list-style: none;
		padding: 0;
		margin: 2.5rem 0 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
		gap: 1rem;
	}
	.grid a {
		height: 100%;
		display: grid;
		grid-template-rows: auto auto 1fr auto;
		gap: 0.5rem;
		padding: 1.25rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		text-decoration: none;
		transition: border-color 0.15s, transform 0.15s;
	}
	.grid a:hover {
		border-color: color-mix(in oklab, var(--accent) 50%, var(--line));
		transform: translateY(-2px);
	}
	.meta {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		font: 500 0.75rem/1.4 var(--mono);
		color: var(--muted);
	}
	strong {
		font-size: 1.125rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}
	.desc {
		color: var(--muted);
		font-size: 0.9rem;
	}
	.open {
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--accent);
	}
	.empty {
		color: var(--muted);
		margin-top: 2rem;
	}
</style>
