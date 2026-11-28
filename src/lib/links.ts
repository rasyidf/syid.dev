/**
 * Short links for syid.dev.
 * Add an entry, push to main, and syid.dev/<slug> goes live in about a minute.
 * `hidden` links still redirect but are left off the home page.
 */
export type ShortLink = {
	slug: string;
	url: string;
	label: string;
	aliases?: string[];
	hidden?: boolean;
};

export const links: ShortLink[] = [
	{ slug: 'cv', url: 'https://rasyid.dev/resume', label: 'Résumé', aliases: ['resume'] },
	{ slug: 'gh', url: 'https://github.com/rasyidf', label: 'GitHub', aliases: ['github'] },
	{ slug: 'in', url: 'https://www.linkedin.com/in/rasyidufa/', label: 'LinkedIn', aliases: ['linkedin'] },
	{ slug: 'x', url: 'https://x.com/rasyidf_', label: 'X', aliases: ['twitter'] },
	{ slug: 'toucan', url: 'https://toucan.rasyid.dev', label: 'Toucan' },
	{ slug: 'web', url: 'https://rasyid.dev', label: 'rasyid.dev', aliases: ['site', 'home'] }
];

const index = new Map<string, ShortLink>();
for (const link of links) {
	for (const key of [link.slug, ...(link.aliases ?? [])]) index.set(key.toLowerCase(), link);
}

export const findLink = (slug: string) => index.get(slug.toLowerCase());
