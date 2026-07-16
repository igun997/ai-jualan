import { localizeUrl } from '$lib/paraglide/runtime';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';

const internalOrigin = 'https://svelte-shopframe.local';

export function localizeInternalHref(href: string, locale: StorefrontLocale): string {
	if (!href.startsWith('/') || href.startsWith('//')) return href;

	const localizedUrl = localizeUrl(new URL(href, internalOrigin), { locale });
	return `${localizedUrl.pathname}${localizedUrl.search}${localizedUrl.hash}`;
}

export function localePreferenceHref(href: string, locale: StorefrontLocale): string {
	const url = new URL(href, internalOrigin);
	url.searchParams.set('locale', locale);
	return `${url.pathname}${url.search}${url.hash}`;
}
