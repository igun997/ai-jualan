import type { PageServerLoad } from './$types';
import { getLocale } from '$lib/paraglide/runtime';
import { constrainCatalogQuery, parseCatalogQuery } from '$lib/components/storefront/catalog/query';
import { getCatalog } from '$lib/server/storefront/catalog-repository';
import { getHomepage } from '$lib/server/storefront/homepage-repository';

export const load: PageServerLoad = async ({ params, url }) => {
	const query = parseCatalogQuery(url.searchParams);
	query.categoryIds = [
		...new Set([...(params.category ? [params.category] : []), ...query.categoryIds])
	];
	const locale = getLocale();

	const [catalog, homepage] = await Promise.all([getCatalog(locale, query), getHomepage(locale)]);

	return {
		catalog,
		query: constrainCatalogQuery(query, catalog.maxPrice),
		locale,
		category: params.category,
		navigation: homepage.navigation
	};
};
