import type { PageServerLoad } from './$types';
import { createProducts } from '$lib/components/storefront/fixtures';
import { deriveCatalog } from '$lib/components/storefront/product/catalog';
import { getLocale } from '$lib/paraglide/runtime';
import { parseCatalogQuery } from '$lib/server/storefront/catalog-query';
import { getHomepage } from '$lib/server/storefront/homepage-repository';

export const load: PageServerLoad = async ({ url }) => {
	const locale = getLocale();
	const products = createProducts(locale);
	const query = parseCatalogQuery(url.searchParams, products);
	const catalog = deriveCatalog(products, query);
	const homepage = await getHomepage(locale);

	return {
		locale,
		products,
		query,
		catalog,
		navigation: homepage.navigation,
		footer: homepage.footer,
		canonicalUrl: `${url.origin}/collections`
	};
};
