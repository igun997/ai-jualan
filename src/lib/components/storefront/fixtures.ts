import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
import type { Product, ProductVariant } from './domain';

const image = (query: string, quality = 85) =>
	`https://images.unsplash.com/${query}?auto=format&fit=crop&w=900&q=${quality}`;

export const productImages = {
	laptop: [
		image('photo-1517336714731-489689fd1ca8'),
		image('photo-1496181133206-80ce9b88a853', 60)
	],
	desktop: [
		image('photo-1587202372775-e229f172b9d7'),
		image('photo-1593640408182-31c70c8268f5', 60)
	],
	component: [
		image('photo-1555617981-dac3880eac6e'),
		image('photo-1587202372634-32705e3bf49c', 60)
	],
	accessory: [
		image('photo-1587829741301-dc798b83add3'),
		image('photo-1541140532154-b024d705b90a', 60)
	],
	canvasWeekender: [
		image('photo-1517336714731-489689fd1ca8'),
		image('photo-1496181133206-80ce9b88a853', 60)
	],
	everydaySneaker: [
		image('photo-1587202372775-e229f172b9d7'),
		image('photo-1593640408182-31c70c8268f5', 60)
	]
} as const;

type CategoryId = 'laptops' | 'desktops' | 'components' | 'accessories';

type ProductSeed = {
	id: string;
	title: string;
	categoryId: CategoryId;
	price: number;
	compareAtPrice?: number;
	variants: string[];
};

const catalog: ProductSeed[] = [
	{
		id: 'aurora-14',
		title: 'Aurora 14 OLED',
		categoryId: 'laptops',
		price: 18499000,
		compareAtPrice: 19999000,
		variants: ['16GB / 512GB', '32GB / 1TB']
	},
	{
		id: 'forge-16',
		title: 'Forge 16 Gaming',
		categoryId: 'laptops',
		price: 21999000,
		variants: ['RTX 4060', 'RTX 4070']
	},
	{
		id: 'studio-15',
		title: 'Studio 15 Creator',
		categoryId: 'laptops',
		price: 16799000,
		variants: ['16GB / 1TB', '32GB / 1TB']
	},
	{
		id: 'roam-13',
		title: 'Roam 13 Ultralight',
		categoryId: 'laptops',
		price: 13999000,
		variants: ['Silver', 'Midnight']
	},
	{
		id: 'orbit-14',
		title: 'Orbit 14 AI PC',
		categoryId: 'laptops',
		price: 15499000,
		variants: ['16GB / 512GB', '16GB / 1TB']
	},
	{
		id: 'ledger-15',
		title: 'Ledger 15 Business',
		categoryId: 'laptops',
		price: 12499000,
		variants: ['i5 / 16GB', 'i7 / 16GB']
	},
	{
		id: 'pixel-16',
		title: 'Pixel 16 Pro',
		categoryId: 'laptops',
		price: 26499000,
		variants: ['RTX 4060', 'RTX 4070']
	},
	{
		id: 'entry-14',
		title: 'Entry 14 Everyday',
		categoryId: 'laptops',
		price: 7999000,
		variants: ['8GB / 512GB', '16GB / 512GB']
	},
	{
		id: 'atlas-r7',
		title: 'Atlas R7 Desktop',
		categoryId: 'desktops',
		price: 22999000,
		variants: ['RTX 4060', 'RTX 4070']
	},
	{
		id: 'atlas-i7',
		title: 'Atlas i7 Desktop',
		categoryId: 'desktops',
		price: 24999000,
		variants: ['32GB / 1TB', '32GB / 2TB']
	},
	{
		id: 'nova-r5',
		title: 'Nova R5 Starter PC',
		categoryId: 'desktops',
		price: 11999000,
		variants: ['RX 7600', 'RTX 4060']
	},
	{
		id: 'nova-i5',
		title: 'Nova i5 Starter PC',
		categoryId: 'desktops',
		price: 10999000,
		variants: ['16GB / 512GB', '32GB / 1TB']
	},
	{
		id: 'vertex-4k',
		title: 'Vertex 4K Rig',
		categoryId: 'desktops',
		price: 42999000,
		variants: ['RTX 4080 Super', 'RTX 4090']
	},
	{
		id: 'quiet-s1',
		title: 'Quiet S1 Workstation',
		categoryId: 'desktops',
		price: 31999000,
		variants: ['64GB / 2TB', '96GB / 4TB']
	},
	{
		id: 'mini-n1',
		title: 'Mini N1 Compact PC',
		categoryId: 'desktops',
		price: 8999000,
		variants: ['16GB / 512GB', '32GB / 1TB']
	},
	{
		id: 'stream-x',
		title: 'Stream X Creator PC',
		categoryId: 'desktops',
		price: 27999000,
		variants: ['RTX 4070 Super', 'RTX 4070 Ti Super']
	},
	{
		id: 'zenith-5070',
		title: 'Zenith RTX 5070',
		categoryId: 'components',
		price: 12499000,
		variants: ['12GB', '16GB']
	},
	{
		id: 'flux-9070',
		title: 'Flux RX 9070 XT',
		categoryId: 'components',
		price: 11999000,
		variants: ['Reference', 'Triple Fan']
	},
	{
		id: 'core-i7',
		title: 'Core i7 14700K',
		categoryId: 'components',
		price: 6299000,
		variants: ['Boxed', 'Tray']
	},
	{
		id: 'ryzen-7',
		title: 'Ryzen 7 9800X3D',
		categoryId: 'components',
		price: 8999000,
		variants: ['Boxed', 'Bundle Ready']
	},
	{
		id: 'vector-b850',
		title: 'Vector B850 WiFi',
		categoryId: 'components',
		price: 3499000,
		variants: ['ATX', 'Micro ATX']
	},
	{
		id: 'pulse-ddr5',
		title: 'Pulse DDR5 Memory',
		categoryId: 'components',
		price: 1899000,
		variants: ['32GB 6000', '64GB 6000']
	},
	{
		id: 'vault-nvme',
		title: 'Vault NVMe Gen5',
		categoryId: 'components',
		price: 2499000,
		variants: ['1TB', '2TB']
	},
	{
		id: 'forge-850',
		title: 'Forge 850W Gold PSU',
		categoryId: 'components',
		price: 2099000,
		variants: ['Black', 'White']
	},
	{
		id: 'view-27',
		title: 'View 27 QHD Monitor',
		categoryId: 'accessories',
		price: 4299000,
		variants: ['165Hz', '240Hz']
	},
	{
		id: 'view-32',
		title: 'View 32 4K Monitor',
		categoryId: 'accessories',
		price: 7999000,
		variants: ['IPS', 'Mini LED']
	},
	{
		id: 'key-tkl',
		title: 'Key TKL Mechanical',
		categoryId: 'accessories',
		price: 1299000,
		variants: ['Linear', 'Tactile']
	},
	{
		id: 'key-75',
		title: 'Key 75 Wireless',
		categoryId: 'accessories',
		price: 1699000,
		variants: ['Black', 'Cream']
	},
	{
		id: 'glide-pro',
		title: 'Glide Pro Mouse',
		categoryId: 'accessories',
		price: 999000,
		variants: ['Black', 'White']
	},
	{
		id: 'dock-12',
		title: 'Dock 12 Thunderbolt',
		categoryId: 'accessories',
		price: 2899000,
		variants: ['Windows', 'Universal']
	},
	{
		id: 'voice-h7',
		title: 'Voice H7 Headset',
		categoryId: 'accessories',
		price: 1499000,
		variants: ['Closed Back', 'Open Back']
	},
	{
		id: 'arm-dual',
		title: 'Arm Dual Monitor Mount',
		categoryId: 'accessories',
		price: 1199000,
		variants: ['Black', 'Silver']
	}
];

const categoryLabels: Record<CategoryId, string> = {
	laptops: 'Laptops',
	desktops: 'Desktop PCs',
	components: 'PC Components',
	accessories: 'Accessories'
};

const categoryImages: Record<CategoryId, readonly string[]> = {
	laptops: productImages.laptop,
	desktops: productImages.desktop,
	components: productImages.component,
	accessories: productImages.accessory
};

const variants = (labels: string[], productIndex: number): ProductVariant[] =>
	labels.map((label, index) => ({
		id: `${productIndex}-${index}`,
		label,
		available: !(productIndex % 7 === 0 && index === 1)
	}));

export function createProducts(locale: StorefrontLocale): Product[] {
	void locale;
	return catalog.map((product, index) => ({
		id: product.id,
		title: product.title,
		slug: product.id,
		images: [...categoryImages[product.categoryId]],
		price: { amount: product.price, currency: 'IDR' },
		compareAtPrice: product.compareAtPrice
			? { amount: product.compareAtPrice, currency: 'IDR' }
			: undefined,
		categoryId: product.categoryId,
		categoryLabel: categoryLabels[product.categoryId],
		variants: variants(product.variants, index),
		rating: Number((4.2 + (index % 8) * 0.1).toFixed(1)),
		reviewCount: 18 + index * 13,
		salesCount: 42 + index * 37,
		stock: index % 11 === 0 ? 0 : 4 + (index % 17)
	}));
}

export const products = createProducts('en');
