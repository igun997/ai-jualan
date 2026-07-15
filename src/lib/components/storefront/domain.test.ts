/// <reference types="bun" />

import { expect, test } from 'bun:test';
import { formatMoney, getDiscountPercent } from './domain';

test('formats IDR minor units without fractional digits', () => {
	expect(formatMoney({ amount: 12990000, currency: 'IDR' })).toBe('Rp12.990.000');
});

test('calculates discount percentage from list and sale price', () => {
	expect(
		getDiscountPercent({ amount: 12990000, currency: 'IDR' }, { amount: 9990000, currency: 'IDR' })
	).toBe(23);
});
