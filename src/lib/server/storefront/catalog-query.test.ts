/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { products } from '$lib/components/storefront/fixtures';
import { parseCatalogQuery } from './catalog-query';

test('parses supported catalog URL state', () => {
	const query = parseCatalogQuery(
		new URLSearchParams(
			'category=laptops&sort=price-asc&rating=4.5&minPrice=1000000&maxPrice=20000000&page=2'
		),
		products
	);
	expect(query.filters.categoryId).toBe('laptops');
	expect(query.sort).toBe('price-asc');
	expect(query.filters.minRating).toBe(4.5);
	expect(query.page).toBe(2);
});

test('falls back safely for unsupported catalog URL state', () => {
	const query = parseCatalogQuery(
		new URLSearchParams('category=unknown&sort=loud&page=-5'),
		products
	);
	expect(query.filters.categoryId).toBeUndefined();
	expect(query.sort).toBe('featured');
	expect(query.page).toBe(1);
});
