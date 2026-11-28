import { page } from '$app/state';

export const REPO = 'https://github.com/rasyidf/syid.dev';

/** On play.syid.dev the playground lives at the root; elsewhere it's under /play. */
export function playBase() {
	return page.url.hostname.startsWith('play.') ? '' : '/play';
}
