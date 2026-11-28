import { links } from '#lib/links.ts';
export const load = () => ({ links: links.filter((l) => !l.hidden) });
