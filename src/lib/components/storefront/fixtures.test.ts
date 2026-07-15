/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { products } from './fixtures';

test('product fixtures provide a primary image and positive price', () => {
	expect(products.every((product) => product.images.length > 0 && product.price.amount > 0)).toBe(
		true
	);
});
