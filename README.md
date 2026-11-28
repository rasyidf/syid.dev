# syid.dev

Short links and a playground, both on Cloudflare Workers. Every push to `main` redeploys.

| What | Where | Worker | Root dir |
| --- | --- | --- | --- |
| Short links | `syid.dev/<key>` | `syid-links` | `/` (map in `src/links.ts`) |
| Playground | `play.syid.dev` | `syid-play` | `/play` (static files in `play/public/`) |

Add a short link: add a line to `src/links.ts`, push.
Add an experiment: create `play/public/<name>/index.html`, link it from `play/public/index.html`, push.
