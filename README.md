# syid.dev

Short links and a playground by Muhammad Fahmi Rasyid. One SvelteKit app on Cloudflare Workers serves both:

- **syid.dev** — short links (`syid.dev/cv`, `/gh`, `/in`, `/x`, …) and a small home page listing them.
- **play.syid.dev** — the playground gallery and its experiments.

Every push to `main` deploys (Workers Builds). Branches get preview URLs.

## Add a short link

Edit [`src/lib/links.ts`](src/lib/links.ts) and add an entry:

```ts
{ slug: 'blog', url: 'https://rasyid.dev/blog', label: 'Blog', aliases: ['b'] },
```

Set `hidden: true` to keep it working but off the home page.

## Add an experiment

Create a folder in [`src/lib/experiments/`](src/lib/experiments) with two files:

```
src/lib/experiments/my-idea/
  meta.ts            export default { title, description, date: 'YYYY-MM-DD', tags: [] }
  Experiment.svelte  the experiment
```

It appears in the gallery at `play.syid.dev/my-idea`. Add `draft: true` to `meta.ts` to show it only in `npm run dev`.
Experiments can use the site's CSS variables (`--accent`, `--line`, `--radius`, `--mono`, …).

## Develop

```sh
npm install
npm run dev        # http://localhost:5173, playground at /play
npm run check
npm run preview    # build + run on the Workers runtime
```

## Cloudflare settings

The Worker is `syid-links` (Workers Builds, connected to this repo). Both the production and the preview build settings use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (production) / `npx wrangler preview` (other branches)
- Root directory: `/`

Custom domains: `syid.dev` and `play.syid.dev`, both on `syid-links`.
