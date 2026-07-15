export interface Money {
	/** Monetary amount in minor units. */
	amount: number;
	currency: 'IDR';
}

export interface ProductVariant {
	id: string;
	label: string;
	available: boolean;
}

export interface Product {
	id: string;
	title: string;
	slug: string;
	images: string[];
	price: Money;
	compareAtPrice?: Money;
	categoryId: string;
	categoryLabel: string;
	variants: ProductVariant[];
	rating: number;
	reviewCount: number;
	salesCount: number;
	stock: number;
}

export interface Review {
	id: string;
	productId: string;
	author: string;
	avatar: string;
	rating: number;
	comment: string;
	createdAt: string;
}

export interface CartLine {
	product: Product;
	variantId?: string;
	quantity: number;
}

export interface Coupon {
	code: string;
	label: string;
	discount: Money;
}

export interface ShippingOption {
	id: string;
	label: string;
	description: string;
	price: Money;
}

export interface PaymentMethod {
	id: string;
	label: string;
	description: string;
}

export function formatMoney(money: Money, locale = 'id-ID') {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency: money.currency,
		maximumFractionDigits: 0
	})
		.format(money.amount)
		.replace(/\u00a0/g, '');
}

export function getDiscountPercent(compareAtPrice: Money, price: Money) {
	if (compareAtPrice.amount <= price.amount) return 0;
	return Math.round(((compareAtPrice.amount - price.amount) / compareAtPrice.amount) * 100);
}
