import { Store } from '@tanstack/store';

export interface CartItem {
	id: string;
	name: string;
	price: number;
	quantity: number;
	image: string;
}
export interface CartState {
	items: CartItem[];
}
export const cartStore = new Store<CartState>({ items: [] });
export const cartActions = {
	add(item: Omit<CartItem, 'quantity'>) {
		cartStore.setState((state) => {
			const current = state.items.find((entry) => entry.id === item.id);
			return {
				items: current
					? state.items.map((entry) =>
							entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
						)
					: [...state.items, { ...item, quantity: 1 }]
			};
		});
	},
	remove(id: string) {
		cartStore.setState((state) => ({ items: state.items.filter((item) => item.id !== id) }));
	},
	updateQuantity(id: string, quantity: number) {
		cartStore.setState((state) => ({
			items: state.items.map((item) =>
				item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
			)
		}));
	},
	clear() {
		cartStore.setState(() => ({ items: [] }));
	}
};
