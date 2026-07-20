import { expect, test } from 'bun:test';
import { parseCatalogQuery, serializeCatalogQuery } from './query';

test('parses catalog URL state and clamps invalid values', () => {
	const query = parseCatalogQuery(
		new URLSearchParams({
			minPrice: '-1',
			maxPrice: '10000000',
			rating: '4.5',
			variant: 'natural',
			sort: 'price-desc',
			page: '2'
		})
	);

	expect(query).toEqual({
		minPrice: 0,
		maxPrice: 10000000,
		minRating: 4.5,
		variantId: 'natural',
		sort: 'price-desc',
		page: 2
	});
});

test('serializes only non-default catalog URL state', () => {
	const query = serializeCatalogQuery({
		categoryId: 'travel',
		minPrice: 0,
		maxPrice: 9990000,
		minRating: 0,
		variantId: undefined,
		sort: 'featured',
		page: 1
	});

	expect(query.toString()).toBe('category=travel&maxPrice=9990000');
});
