import { expect, test } from 'bun:test';
import { constrainCatalogQuery, parseCatalogQuery, serializeCatalogQuery } from './query';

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
		categoryIds: [],
		minPrice: 0,
		maxPrice: 10000000,
		minRating: 4.5,
		variantId: 'natural',
		sort: 'price-desc',
		page: 2
	});
});

test('parses repeated categories for a multi-select catalog filter', () => {
	expect(
		parseCatalogQuery(
			new URLSearchParams([
				['category', 'travel'],
				['category', 'footwear'],
				['category', 'travel']
			])
		)
	).toMatchObject({ categoryIds: ['travel', 'footwear'] });
});

test('keeps default price ceiling when URL omits max price', () => {
	expect(parseCatalogQuery(new URLSearchParams()).maxPrice).toBe(Infinity);
});

test('constrains an unbounded price ceiling to catalog data bounds', () => {
	const query = constrainCatalogQuery(parseCatalogQuery(new URLSearchParams()), 9990000);

	expect(query.maxPrice).toBe(9990000);
});

test('serializes only non-default catalog URL state', () => {
	const query = serializeCatalogQuery({
		categoryIds: ['travel'],
		minPrice: 0,
		maxPrice: 9990000,
		minRating: 0,
		variantId: undefined,
		sort: 'featured',
		page: 1
	});

	expect(query.toString()).toBe('category=travel&maxPrice=9990000');
});
