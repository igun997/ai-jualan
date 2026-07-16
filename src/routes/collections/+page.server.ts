import type { PageServerLoad } from './$types';
import { createProducts } from '$lib/components/storefront/fixtures';
import { deriveCatalog } from '$lib/components/storefront/product/catalog';
import { getLocale } from '$lib/paraglide/runtime';
import { parseCatalogQuery } from '$lib/server/storefront/catalog-query';

export const load: PageServerLoad = ({ url }) => {
	const locale = getLocale();
	const products = createProducts(locale);
	const query = parseCatalogQuery(url.searchParams, products);
	const catalog = deriveCatalog(products, query);

	return { locale, products, query, catalog, canonicalUrl: `${url.origin}/collections` };
};
