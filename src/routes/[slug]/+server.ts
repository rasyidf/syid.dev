import { error } from '@sveltejs/kit';
import { findLink } from '#lib/links.ts';

export const GET = ({ params }) => {
	const link = findLink(params.slug);
	if (!link) error(404, `No short link for /${params.slug}`);
	return new Response(null, {
		status: 302,
		headers: { location: link.url, 'cache-control': 'public, max-age=300' }
	});
};
