# syid.dev

- `syid.dev/<key>` short links: Cloudflare Worker, map in `src/links.ts`.
- `play.syid.dev`: Cloudflare Pages, static experiments in `play/` (one folder per experiment).

Deploy: connect this repo in Cloudflare (Workers & Pages > Create > Import a repository) twice:
1. Worker `syid-links` (root, uses wrangler.toml), custom domain syid.dev.
2. Pages project `syid-play`, build output dir `play`, custom domain play.syid.dev.
Every push to main redeploys both.
