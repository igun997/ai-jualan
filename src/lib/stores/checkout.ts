import { Store } from '@tanstack/store';
import type { Money, PaymentMethod, ShippingOption } from '$lib/components/storefront/domain';

export interface CheckoutState {
	subtotal: Money;
	shipping?: ShippingOption;
	payment?: PaymentMethod;
	couponAmount: Money;
	paid: boolean;
	total: Money;
}

const zero: Money = { amount: 0, currency: 'IDR' };
function calculateTotal(state: Omit<CheckoutState, 'total'>): Money {
	return {
		amount: Math.max(
			0,
			state.subtotal.amount + (state.shipping?.price.amount ?? 0) - state.couponAmount.amount
		),
		currency: 'IDR'
	};
}
function initial(): CheckoutState {
	const state = { subtotal: zero, couponAmount: zero, paid: false };
	return { ...state, total: calculateTotal(state) };
}
export const checkoutStore = new Store<CheckoutState>(initial());
function update(change: (state: CheckoutState) => Omit<CheckoutState, 'total'>) {
	checkoutStore.setState((state) => {
		const next = change(state);
		return { ...next, total: calculateTotal(next) };
	});
}
export const checkoutActions = {
	reset() {
		checkoutStore.setState(() => initial());
	},
	setSubtotal(subtotal: Money) {
		update((state) => ({ ...state, subtotal }));
	},
	selectShipping(shipping: ShippingOption) {
		update((state) => ({ ...state, shipping }));
	},
	selectPayment(payment: PaymentMethod) {
		update((state) => ({ ...state, payment }));
	},
	applyCoupon(couponAmount: Money) {
		update((state) => ({ ...state, couponAmount }));
	},
	completePayment() {
		update((state) => ({ ...state, paid: true }));
	}
};
