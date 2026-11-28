<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} · syid.dev</title></svelte:head>

<main class="shell">
	<p class="eyebrow">{page.status}</p>
	<h1>{page.status === 404 ? 'Nothing here.' : 'Something broke.'}</h1>
	<p class="lede">{page.error?.message}</p>
	<p><a href="https://syid.dev">See all links →</a></p>
</main>
