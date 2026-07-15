import type { PageServerLoad } from './$types';
import { getHomepage } from '$lib/server/storefront/homepage-repository';

export const load: PageServerLoad = async ({ url }) => {
	const homepage = await getHomepage();

	return {
		homepage,
		canonicalUrl: new URL(homepage.meta.canonicalPath, url.origin).toString()
	};
};
