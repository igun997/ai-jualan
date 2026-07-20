import { expect, test } from 'bun:test';
import { products } from '$lib/components/storefront/fixtures';
import { cartActions, cartStore } from './cart';

test('merges matching product variant lines and keeps IDR minor-unit subtotal', () => {
	cartActions.clear();
	const product = products[0]!;

	cartActions.add({ product, variantId: 'natural', quantity: 1 });
	cartActions.add({ product, variantId: 'natural', quantity: 2 });

	expect(cartStore.state.items).toEqual([{ product, variantId: 'natural', quantity: 3 }]);
	expect(cartActions.itemCount()).toBe(3);
	expect(cartActions.subtotal()).toEqual({ amount: 29970000, currency: 'IDR' });
});

test('keeps selected variants in separate cart lines', () => {
	cartActions.clear();
	const product = products[1]!;

	cartActions.add({ product, variantId: '39', quantity: 1 });
	cartActions.add({ product, variantId: '40', quantity: 1 });

	expect(cartStore.state.items).toHaveLength(2);
});
