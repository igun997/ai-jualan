export type CatalogSort = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface CatalogQuery {
	categoryIds: string[];
	minPrice: number;
	maxPrice: number;
	minRating: number;
	variantId?: string;
	sort: CatalogSort;
	page: number;
}

export const defaultCatalogQuery: CatalogQuery = {
	categoryIds: [],
	minPrice: 0,
	maxPrice: Infinity,
	minRating: 0,
	sort: 'featured',
	page: 1
};

function optionalValue(value: string | null) {
	const normalized = value?.trim();
	return normalized || undefined;
}

function optionalValues(values: string[]) {
	return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function numberValue(value: string | null, fallback: number, minimum = 0) {
	if (value === null || value.trim() === '') return fallback;
	const parsed = Number(value);
	return Number.isFinite(parsed) && parsed >= minimum ? parsed : fallback;
}

export function parseCatalogQuery(searchParams: URLSearchParams): CatalogQuery {
	const sort = searchParams.get('sort');

	return {
		categoryIds: optionalValues(searchParams.getAll('category')),
		minPrice: numberValue(searchParams.get('minPrice'), 0),
		maxPrice: numberValue(searchParams.get('maxPrice'), Infinity),
		minRating: numberValue(searchParams.get('rating'), 0),
		variantId: optionalValue(searchParams.get('variant')),
		sort: sort === 'price-asc' || sort === 'price-desc' || sort === 'rating' ? sort : 'featured',
		page: Math.max(1, Math.floor(numberValue(searchParams.get('page'), 1, 1)))
	};
}

export function constrainCatalogQuery(query: CatalogQuery, maximumPrice: number): CatalogQuery {
	return {
		...query,
		minPrice: Math.min(query.minPrice, maximumPrice),
		maxPrice: Math.min(query.maxPrice, maximumPrice)
	};
}

export function serializeCatalogQuery(query: CatalogQuery): URLSearchParams {
	const searchParams = new URLSearchParams();
	for (const categoryId of query.categoryIds) searchParams.append('category', categoryId);
	if (query.minPrice > 0) searchParams.set('minPrice', String(query.minPrice));
	if (Number.isFinite(query.maxPrice)) searchParams.set('maxPrice', String(query.maxPrice));
	if (query.minRating > 0) searchParams.set('rating', String(query.minRating));
	if (query.variantId) searchParams.set('variant', query.variantId);
	if (query.sort !== 'featured') searchParams.set('sort', query.sort);
	if (query.page > 1) searchParams.set('page', String(query.page));
	return searchParams;
}
