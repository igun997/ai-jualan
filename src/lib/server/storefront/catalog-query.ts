import type { Product } from '$lib/components/storefront/domain';
import type { CatalogQuery, CatalogSort } from '$lib/components/storefront/product/catalog';

const sorts: CatalogSort[] = ['featured', 'price-asc', 'price-desc', 'rating-desc'];

export function parseCatalogQuery(params: URLSearchParams, products: Product[]): CatalogQuery {
	const categoryId = params.get('category') ?? undefined;
	const validCategory = products.some((product) => product.categoryId === categoryId)
		? categoryId
		: undefined;
	const parseNumber = (key: string, fallback: number) => {
		const value = Number(params.get(key));
		return Number.isFinite(value) ? value : fallback;
	};
	const sort = params.get('sort') as CatalogSort;
	return {
		filters: {
			categoryId: validCategory,
			variantId: undefined,
			minRating: Math.max(0, Math.min(5, parseNumber('rating', 0))),
			minPrice: Math.max(0, parseNumber('minPrice', 0)),
			maxPrice: Math.max(0, parseNumber('maxPrice', Infinity))
		},
		sort: sorts.includes(sort) ? sort : 'featured',
		page: Math.max(1, Math.floor(parseNumber('page', 1))),
		pageSize: 12
	};
}
