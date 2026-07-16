import { sequence } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { DEFAULT_LOCALE } from '$app/env/private';
import { auth } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import type { Handle } from '@sveltejs/kit';
import { getTextDirection } from '$lib/paraglide/runtime';
import { paraglideMiddleware } from '$lib/paraglide/server';
import { resolveDefaultLocale } from '$lib/server/i18n/default-locale';

const handleDefaultLocale: Handle = ({ event, resolve }) => {
	if (event.url.pathname !== '/' || resolveDefaultLocale(DEFAULT_LOCALE) !== 'id') {
		return resolve(event);
	}

	return Response.redirect(new URL('/id/', event.url), 307);
};

const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ request, locale }) => {
		event.request = request;

		return resolve(event, {
			transformPageChunk: ({ html }) =>
				html
					.replace('%paraglide.lang%', locale)
					.replace('%paraglide.dir%', getTextDirection(locale))
		});
	});

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle: Handle = sequence(handleDefaultLocale, handleParaglide, handleBetterAuth);
