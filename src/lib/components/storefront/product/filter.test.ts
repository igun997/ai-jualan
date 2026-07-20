/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { products } from '../fixtures';
import { clampPriceRange, filterProducts, priceRangeStep } from './filter';

test('uses a precision-preserving price slider step', () => {
	expect(priceRangeStep(9990000)).toBe(10000);
	expect(priceRangeStep(10000000)).toBe(100000);
});

test('clamps price input to catalog bounds without inverting range', () => {
	expect(clampPriceRange({ minPrice: 12000000, maxPrice: 1000000 }, 9990000)).toEqual({
		minPrice: 1000000,
		maxPrice: 9990000
	});
});

test('filters products using every selected category', () => {
	const filtered = filterProducts(products, {
		categoryIds: ['travel'],
		minPrice: 0,
		maxPrice: Infinity,
		minRating: 0,
		variantId: undefined
	});

	expect(filtered.map((product) => product.id)).toEqual(['canvas-weekender']);
});

test('filters products by category and rating', () => {
	const filtered = filterProducts(products, {
		categoryIds: ['travel'],
		minPrice: 0,
		maxPrice: Infinity,
		minRating: 4.7,
		variantId: undefined
	});
	expect(filtered.map((product) => product.id)).toEqual(['canvas-weekender']);
});
