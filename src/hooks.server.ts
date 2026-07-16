import { sequence } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { DEFAULT_LOCALE } from '$app/env/private';
import { auth } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import type { Handle } from '@sveltejs/kit';
import { getTextDirection } from '$lib/paraglide/runtime';
import { paraglideMiddleware } from '$lib/paraglide/server';
import {
	resolveDefaultLocale,
	storefrontLocales,
	type StorefrontLocale
} from '$lib/server/i18n/default-locale';

const localePreferenceCookie = 'SVELTE_SHOPFRAME_LOCALE';

function parseLocale(value: string | null): StorefrontLocale | undefined {
	return storefrontLocales.find((locale) => locale === value);
}

const handleDefaultLocale: Handle = ({ event, resolve }) => {
	const requestedLocale = parseLocale(event.url.searchParams.get('locale'));
	if (requestedLocale) {
		event.cookies.set(localePreferenceCookie, requestedLocale, { path: '/', sameSite: 'lax' });
		const redirectUrl = new URL(event.url);
		redirectUrl.searchParams.delete('locale');
		if (redirectUrl.pathname === '/' && requestedLocale === 'id') redirectUrl.pathname = '/id/';
		return new Response(null, {
			status: 307,
			headers: {
				location: redirectUrl.href,
				'set-cookie': `${localePreferenceCookie}=${requestedLocale}; Path=/; SameSite=Lax`
			}
		});
	}

	const preferredLocale = parseLocale(event.cookies.get(localePreferenceCookie) ?? null);
	const rootLocale = preferredLocale ?? resolveDefaultLocale(DEFAULT_LOCALE);
	if (event.url.pathname === '/' && rootLocale === 'id') {
		return Response.redirect(new URL('/id/', event.url), 307);
	}

	return resolve(event);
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
