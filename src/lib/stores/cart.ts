import { Store } from '@tanstack/store';
import type { CartLine, Money, Product } from '$lib/components/storefront/domain';

export interface CartState {
	items: CartLine[];
}

const zero: Money = { amount: 0, currency: 'IDR' };

export const cartStore = new Store<CartState>({ items: [] });

function lineId(productId: string, variantId?: string) {
	return `${productId}:${variantId ?? ''}`;
}

function subtotal(items: CartLine[]): Money {
	return {
		amount: items.reduce((total, item) => total + item.product.price.amount * item.quantity, 0),
		currency: 'IDR'
	};
}

export const cartActions = {
	add(line: { product: Product; variantId?: string; quantity?: number }) {
		const quantity = Math.max(1, line.quantity ?? 1);
		cartStore.setState((state) => {
			const id = lineId(line.product.id, line.variantId);
			const current = state.items.find((item) => lineId(item.product.id, item.variantId) === id);

			return {
				items: current
					? state.items.map((item) =>
							lineId(item.product.id, item.variantId) === id
								? { ...item, quantity: item.quantity + quantity }
								: item
						)
					: [...state.items, { ...line, quantity }]
			};
		});
	},
	remove(productId: string, variantId?: string) {
		cartStore.setState((state) => ({
			items: state.items.filter(
				(item) => lineId(item.product.id, item.variantId) !== lineId(productId, variantId)
			)
		}));
	},
	updateQuantity(productId: string, variantId: string | undefined, quantity: number) {
		cartStore.setState((state) => ({
			items: state.items.map((item) =>
				lineId(item.product.id, item.variantId) === lineId(productId, variantId)
					? { ...item, quantity: Math.max(1, quantity) }
					: item
			)
		}));
	},
	clear() {
		cartStore.setState(() => ({ items: [] }));
	},
	itemCount() {
		return cartStore.state.items.reduce((count, item) => count + item.quantity, 0);
	},
	subtotal() {
		return cartStore.state.items.length ? subtotal(cartStore.state.items) : zero;
	}
};
