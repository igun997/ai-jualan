/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { createProducts, products } from './fixtures';

const expectedCategoryIds = [
	'processor',
	'motherboard',
	'graphics-card',
	'memory',
	'storage',
	'power-supply',
	'pc-case',
	'notebook'
];

test('provides 24 products evenly across computer categories', () => {
	expect(products).toHaveLength(24);
	expect([...new Set(products.map((product) => product.categoryId))]).toEqual(expectedCategoryIds);

	for (const categoryId of expectedCategoryIds) {
		expect(products.filter((product) => product.categoryId === categoryId)).toHaveLength(3);
	}
});

test('provides unique product identity, seeded placeholder images, and positive prices', () => {
	expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
	expect(new Set(products.map((product) => product.slug)).size).toBe(products.length);
	expect(
		products.every(
			(product) =>
				product.images.length > 0 &&
				product.images.every((image) => image.startsWith('https://picsum.photos/seed/')) &&
				product.price.amount > 0
		)
	).toBe(true);
});

test('localizes product copy while preserving canonical product data', () => {
	const english = createProducts('en');
	const indonesian = createProducts('id');

	expect(indonesian.map(({ id, slug, images, price }) => ({ id, slug, images, price }))).toEqual(
		english.map(({ id, slug, images, price }) => ({ id, slug, images, price }))
	);
	expect(indonesian.some((product, index) => product.title !== english[index]?.title)).toBe(true);
});
