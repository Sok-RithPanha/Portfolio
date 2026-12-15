import type { Handle } from '@sveltejs/kit/hooks';

/**
 * Reads the language / theme cookies so the very first HTML response is already
 * rendered in the visitor's language and theme (no flash on toggle or reload).
 */
export const handle: Handle = async ({ event, resolve }) => {
	const lang = event.cookies.get('lang') === 'en' ? 'en' : 'ja';
	const themeCookie = event.cookies.get('theme');
	const theme = themeCookie === 'dark' || themeCookie === 'light' ? themeCookie : '';

	event.locals.lang = lang;
	event.locals.theme = theme;
	event.setHeaders({ vary: 'Cookie' });

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang).replace('%theme%', theme)
	});
};
