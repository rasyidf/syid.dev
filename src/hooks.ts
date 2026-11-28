import type { Reroute } from '@sveltejs/kit/hooks';

// play.syid.dev/<x> is served by the /play/<x> routes.
export const reroute: Reroute = ({ url }) => {
	if (url.hostname.startsWith('play.') && !url.pathname.startsWith('/play')) {
		return url.pathname === '/' ? '/play' : `/play${url.pathname}`;
	}
};
