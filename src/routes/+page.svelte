<script lang="ts">
	import { REPO } from '#lib/site.svelte.ts';
	let { data } = $props();
	const host = (url: string) => new URL(url).host.replace(/^www\./, '') + new URL(url).pathname.replace(/\/$/, '');
</script>

<svelte:head>
	<title>syid.dev · short links by Rasyid</title>
	<meta name="description" content="Short links and a playground by Muhammad Fahmi Rasyid." />
</svelte:head>

<main class="shell">
	<p class="eyebrow">syid.dev</p>
	<h1>Short links &amp; small experiments.</h1>
	<p class="lede">
		The short corner of <a href="https://rasyid.dev">rasyid.dev</a>. Every link below also works as
		<code>syid.dev/&lt;name&gt;</code>.
	</p>

	<ul class="links">
		{#each data.links as link (link.slug)}
			<li>
				<a href="/{link.slug}">
					<span class="slug"><span class="dim">/</span>{link.slug}</span>
					<span class="label">{link.label}</span>
					<span class="dest">{host(link.url)}</span>
					<span class="arrow" aria-hidden="true">→</span>
				</a>
			</li>
		{/each}
	</ul>

	<a class="play" href="https://play.syid.dev">
		<span>
			<span class="eyebrow">Playground</span>
			<strong>play.syid.dev</strong>
			<span class="sub">UI experiments, motion studies and things in progress.</span>
		</span>
		<span class="arrow" aria-hidden="true">↗</span>
	</a>

	<footer class="site">
		<span>© {new Date().getFullYear()} Muhammad Fahmi Rasyid</span>
		<span><a href="https://rasyid.dev">rasyid.dev</a> · <a href={REPO}>source</a></span>
	</footer>
</main>

<style>
	code {
		font: 500 0.9em var(--mono);
		color: var(--text);
	}
	.lede a {
		text-underline-offset: 3px;
		text-decoration-color: var(--line);
	}
	.links {
		list-style: none;
		padding: 0;
		margin: 2.5rem 0 0;
		border-top: 1px solid var(--line);
	}
	.links a {
		display: grid;
		grid-template-columns: 6.5rem 1fr auto 1.25rem;
		align-items: baseline;
		gap: 1rem;
		padding: 1rem 0.25rem;
		border-bottom: 1px solid var(--line);
		text-decoration: none;
		transition: background 0.15s;
	}
	.links a:hover {
		background: color-mix(in oklab, var(--accent) 6%, transparent);
	}
	.slug {
		font: 500 0.9375rem var(--mono);
		color: var(--accent);
	}
	.dim {
		color: var(--muted);
	}
	.label {
		font-weight: 500;
	}
	.dest {
		font-size: 0.8125rem;
		color: var(--muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.arrow {
		color: var(--muted);
		transition: transform 0.15s, color 0.15s;
	}
	a:hover .arrow {
		color: var(--accent);
		transform: translateX(3px);
	}
	.play {
		margin-top: 2.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		padding: 1.25rem 1.5rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
		text-decoration: none;
		transition: border-color 0.15s;
	}
	.play:hover {
		border-color: color-mix(in oklab, var(--accent) 50%, var(--line));
	}
	.play > span:first-child {
		display: grid;
		gap: 0.35rem;
	}
	.play strong {
		font-size: 1.125rem;
		font-weight: 600;
	}
	.sub {
		color: var(--muted);
		font-size: 0.9rem;
	}
	@media (max-width: 34rem) {
		.links a {
			grid-template-columns: 4.5rem 1fr 1.25rem;
		}
		.dest {
			display: none;
		}
	}
</style>
