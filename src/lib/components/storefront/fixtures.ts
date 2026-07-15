import type { Product } from './domain';

export const products: Product[] = [
	{
		id: 'canvas-weekender',
		title: 'Canvas Weekender',
		slug: 'canvas-weekender',
		images: [
			'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
			'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=60&sat=-35'
		],
		price: { amount: 9990000, currency: 'IDR' },
		compareAtPrice: { amount: 12990000, currency: 'IDR' },
		categoryId: 'travel',
		categoryLabel: 'Travel',
		variants: [{ id: 'natural', label: 'Natural', available: true }],
		rating: 4.8,
		reviewCount: 124,
		salesCount: 830,
		stock: 12
	},
	{
		id: 'everyday-sneaker',
		title: 'Everyday Sneaker',
		slug: 'everyday-sneaker',
		images: [
			'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
			'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=60&sat=-35'
		],
		price: { amount: 9800000, currency: 'IDR' },
		categoryId: 'footwear',
		categoryLabel: 'Footwear',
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
