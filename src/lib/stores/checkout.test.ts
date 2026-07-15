/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { checkoutActions, checkoutStore } from './checkout';

test('applies selected shipping cost to checkout total', () => {
	checkoutActions.reset();
	checkoutActions.setSubtotal({ amount: 10000000, currency: 'IDR' });
	checkoutActions.selectShipping({
		id: 'express',
		label: 'Express',
		description: 'Next-day delivery',
		price: { amount: 2500000, currency: 'IDR' }
	});
	expect(checkoutStore.state.total.amount).toBe(12500000);
});
