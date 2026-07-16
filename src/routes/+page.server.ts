import type { PageServerLoad } from './$types';
import { getLocale, localizeHref } from '$lib/paraglide/runtime';
import { getHomepage } from '$lib/server/storefront/homepage-repository';

export const load: PageServerLoad = async ({ url }) => {
	const locale = getLocale();
	const homepage = await getHomepage(locale);

	return {
		homepage,
		locale,
		canonicalUrl: new URL(
			localizeHref(homepage.meta.canonicalPath, { locale }),
			url.origin
		).toString()
	};
};
