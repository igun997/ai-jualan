/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { products } from './fixtures';

test('product fixtures provide a primary image and positive price', () => {
	expect(products.every((product) => product.images.length > 0 && product.price.amount > 0)).toBe(
		true
	);
});

test('PC catalog covers every browseable category with configurable products', () => {
	expect(new Set(products.map((product) => product.categoryId))).toEqual(
		new Set(['laptops', 'desktops', 'components', 'accessories'])
	);
	expect(products).toHaveLength(32);
	expect(products.every((product) => product.variants.length >= 2)).toBe(true);
});

test('PC catalog includes unavailable configurations', () => {
	expect(products.some((product) => product.variants.some((variant) => !variant.available))).toBe(
		true
	);
});
