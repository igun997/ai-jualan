import { createProducts } from '$lib/components/storefront/fixtures';
import { filterProducts } from '$lib/components/storefront/product/filter';
import type { CatalogQuery } from '$lib/components/storefront/catalog/query';
import type { Product } from '$lib/components/storefront/domain';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';

export interface CatalogOption {
	id: string;
	label: string;
}

export interface CatalogPagination {
	page: number;
	pageCount: number;
	pageSize: number;
	total: number;
}

export interface CatalogResult {
	products: Product[];
	categories: CatalogOption[];
	variants: CatalogOption[];
	maxPrice: number;
	pagination: CatalogPagination;
}

export interface CatalogRepository {
	getCatalog(locale: StorefrontLocale, query: CatalogQuery): Promise<CatalogResult>;
}

const pageSize = 12;

function options(products: Product[]): Pick<CatalogResult, 'categories' | 'variants'> {
	const categories = new Map<string, string>();
	const variants = new Map<string, string>();
	for (const product of products) {
		categories.set(product.categoryId, product.categoryLabel);
		for (const variant of product.variants) variants.set(variant.id, variant.label);
	}
	return {
		categories: [...categories].map(([id, label]) => ({ id, label })),
		variants: [...variants].map(([id, label]) => ({ id, label }))
	};
}

function sorted(products: Product[], sort: CatalogQuery['sort']) {
	return [...products].sort((left, right) => {
		if (sort === 'price-asc') return left.price.amount - right.price.amount;
		if (sort === 'price-desc') return right.price.amount - left.price.amount;
		if (sort === 'rating') return right.rating - left.rating;
		return 0;
	});
}

const fixtureCatalogRepository: CatalogRepository = {
	async getCatalog(locale, query) {
		const allProducts = createProducts(locale);
		const filtered = sorted(filterProducts(allProducts, query), query.sort);
		const total = filtered.length;
		const pageCount = Math.max(1, Math.ceil(total / pageSize));
		const page = Math.min(query.page, pageCount);
		const start = (page - 1) * pageSize;

		return {
			products: filtered.slice(start, start + pageSize),
			...options(allProducts),
			maxPrice: Math.max(0, ...allProducts.map((product) => product.price.amount)),
			pagination: { page, pageCount, pageSize, total }
		};
	}
};

export const getCatalog = (locale: StorefrontLocale, query: CatalogQuery) =>
	fixtureCatalogRepository.getCatalog(locale, query);
