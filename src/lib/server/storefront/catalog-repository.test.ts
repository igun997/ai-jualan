import { expect, test } from 'bun:test';
import { getCatalog } from './catalog-repository';

test('returns localized filtered catalog data with pagination metadata', async () => {
	const catalog = await getCatalog('id', {
		categoryIds: ['travel'],
		minPrice: 0,
		maxPrice: Infinity,
		minRating: 0,
		variantId: undefined,
		sort: 'featured',
		page: 1
	});

	expect(catalog.products.map((product) => product.id)).toEqual(['canvas-weekender']);
	expect(catalog.products[0]?.title).toBe('Tas Akhir Pekan Kanvas');
	expect(catalog.pagination).toEqual({ page: 1, pageCount: 1, pageSize: 12, total: 1 });
	expect(catalog.categories).toContainEqual({ id: 'travel', label: 'Perjalanan' });
});

test('returns empty result for a valid unmatched filter', async () => {
	const catalog = await getCatalog('en', {
		categoryIds: ['travel'],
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
