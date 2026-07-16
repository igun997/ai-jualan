import { m } from '$lib/paraglide/messages';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
import type { Product } from './domain';

export const productImages = {
	canvasWeekender: [
		'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
		'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=60&sat=-35'
	],
	everydaySneaker: [
		'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
		'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=60&sat=-35'
	]
} as const;

export function createProducts(locale: StorefrontLocale): Product[] {
	return [
		{
			id: 'canvas-weekender',
			title: m.product_canvas_weekender({}, { locale }),
			slug: 'canvas-weekender',
			images: [...productImages.canvasWeekender],
			price: { amount: 9990000, currency: 'IDR' },
			compareAtPrice: { amount: 12990000, currency: 'IDR' },
			categoryId: 'travel',
			categoryLabel: m.product_category_travel({}, { locale }),
			variants: [
				{ id: 'natural', label: m.product_variant_natural({}, { locale }), available: true }
			],
			rating: 4.8,
			reviewCount: 124,
			salesCount: 830,
			stock: 12
		},
		{
			id: 'everyday-sneaker',
			title: m.product_everyday_sneaker({}, { locale }),
			slug: 'everyday-sneaker',
			images: [...productImages.everydaySneaker],
			price: { amount: 9800000, currency: 'IDR' },
			categoryId: 'footwear',
			categoryLabel: m.product_category_footwear({}, { locale }),
			variants: [
				{ id: '39', label: '39', available: true },
				{ id: '40', label: '40', available: false }
			],
			rating: 4.6,
			reviewCount: 86,
			salesCount: 340,
			stock: 0
		}
	];
}

export const products = createProducts('en');
