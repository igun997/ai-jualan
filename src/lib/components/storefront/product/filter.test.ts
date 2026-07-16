/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { products } from '../fixtures';
import { filterProducts } from './filter';

test('filters products by category and rating', () => {
	const filtered = filterProducts(products, {
		categoryId: 'laptops',
		minPrice: 0,
		maxPrice: Infinity,
		minRating: 4.9,
		variantId: undefined
	});
	expect(filtered.map((product) => product.id)).toEqual(['entry-14']);
});
