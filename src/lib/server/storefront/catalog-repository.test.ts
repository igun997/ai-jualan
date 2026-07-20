import { expect, test } from 'bun:test';
import { getCatalog } from './catalog-repository';

test('returns localized filtered catalog data with pagination metadata', async () => {
	const catalog = await getCatalog('id', {
		categoryIds: ['processor'],
		minPrice: 0,
		maxPrice: Infinity,
		minRating: 0,
		variantId: undefined,
		sort: 'featured',
		page: 1
	});

	expect(catalog.products).toHaveLength(3);
	expect(catalog.products.every((product) => product.categoryId === 'processor')).toBe(true);
	expect(catalog.pagination).toEqual({ page: 1, pageCount: 1, pageSize: 12, total: 3 });
	expect(catalog.categories).toContainEqual({ id: 'processor', label: 'Prosesor' });
});

test('returns empty result for a valid unmatched filter', async () => {
	const catalog = await getCatalog('en', {
		categoryIds: ['processor'],
		minPrice: 0,
		maxPrice: Infinity,
		minRating: 5,
		variantId: undefined,
		sort: 'featured',
		page: 1
	});

	expect(catalog.products).toEqual([]);
	expect(catalog.pagination.total).toBe(0);
});
