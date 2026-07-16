import type { Product } from '../domain';
import { filterProducts, type ProductFilterState } from './filter';

export type CatalogSort = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

export interface CatalogQuery {
	filters: ProductFilterState;
	sort: CatalogSort;
	page: number;
	pageSize: number;
}

export interface CatalogResult {
	items: Product[];
	totalItems: number;
	totalPages: number;
	page: number;
}

export function deriveCatalog(products: Product[], query: CatalogQuery): CatalogResult {
	const filtered = filterProducts(products, query.filters);
	const sorted = [...filtered].sort((left, right) => {
		if (query.sort === 'price-asc') return left.price.amount - right.price.amount;
		if (query.sort === 'price-desc') return right.price.amount - left.price.amount;
		if (query.sort === 'rating-desc') return right.rating - left.rating;
		return right.salesCount - left.salesCount;
	});
	const pageSize = Math.max(1, query.pageSize);
	const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
	const page = Math.min(Math.max(1, query.page), totalPages);
	const start = (page - 1) * pageSize;

	return {
		items: sorted.slice(start, start + pageSize),
		totalItems: sorted.length,
		totalPages,
		page
	};
}
