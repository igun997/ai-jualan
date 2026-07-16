/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { products } from '../fixtures';
import { deriveCatalog } from './catalog';

const filters = {
	categoryId: undefined,
	minPrice: 0,
	maxPrice: Infinity,
	minRating: 0,
	variantId: undefined
};

test('derives a sorted catalog page without mutating fixtures', () => {
	const originalFirstProduct = products[0]?.id;
	const result = deriveCatalog(products, {
		filters,
		sort: 'price-asc',
		page: 2,
		pageSize: 4
	});

	expect(result.totalItems).toBe(32);
	expect(result.totalPages).toBe(8);
	expect(result.page).toBe(2);
	expect(result.items).toHaveLength(4);
	expect(result.items[0]?.price.amount).toBeLessThanOrEqual(
		result.items[1]?.price.amount ?? Infinity
	);
	expect(products[0]?.id).toBe(originalFirstProduct);
});

test('clamps invalid catalog pages and preserves empty filter results', () => {
	const result = deriveCatalog(products, {
		filters: { ...filters, categoryId: 'laptops', minRating: 5 },
		sort: 'featured',
		page: 99,
		pageSize: 12
	});

	expect(result.totalItems).toBe(0);
	expect(result.totalPages).toBe(1);
	expect(result.page).toBe(1);
	expect(result.items).toEqual([]);
});
