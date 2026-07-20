import { m } from '$lib/paraglide/messages';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
import type { Product, ProductVariant } from './domain';

export const productImages = {
	processor: ['https://picsum.photos/seed/shopframe-processor/900/900'],
	motherboard: ['https://picsum.photos/seed/shopframe-motherboard/900/900'],
	graphicsCard: ['https://picsum.photos/seed/shopframe-graphics-card/900/900'],
	memory: ['https://picsum.photos/seed/shopframe-memory/900/900'],
	storage: ['https://picsum.photos/seed/shopframe-storage/900/900'],
	powerSupply: ['https://picsum.photos/seed/shopframe-power-supply/900/900'],
	pcCase: ['https://picsum.photos/seed/shopframe-pc-case/900/900'],
	notebook: ['https://picsum.photos/seed/shopframe-notebook/900/900']
} as const;

type ProductSeed = Omit<Product, 'title' | 'categoryLabel' | 'variants'> & {
	title: (locale: StorefrontLocale) => string;
	categoryLabel: (locale: StorefrontLocale) => string;
	variants: ProductVariant[];
};

const categoryLabels = {
	processor: (locale: StorefrontLocale) => m.product_category_processor({}, { locale }),
	motherboard: (locale: StorefrontLocale) => m.product_category_motherboard({}, { locale }),
	'graphics-card': (locale: StorefrontLocale) => m.product_category_graphics_card({}, { locale }),
	memory: (locale: StorefrontLocale) => m.product_category_memory({}, { locale }),
	storage: (locale: StorefrontLocale) => m.product_category_storage({}, { locale }),
	'power-supply': (locale: StorefrontLocale) => m.product_category_power_supply({}, { locale }),
	'pc-case': (locale: StorefrontLocale) => m.product_category_pc_case({}, { locale }),
	notebook: (locale: StorefrontLocale) => m.product_category_notebook({}, { locale })
} as const;

const available = (...labels: string[]): ProductVariant[] =>
	labels.map((label) => ({ id: label.toLowerCase().replaceAll(' ', '-'), label, available: true }));

const productSeeds: ProductSeed[] = [
	{
		id: 'arunika-p5-1440',
		title: (locale) => m.product_arunika_p5_1440({}, { locale }),
		slug: 'arunika-p5-1440',
		images: [...productImages.processor],
		price: { amount: 2899000, currency: 'IDR' },
		compareAtPrice: { amount: 3199000, currency: 'IDR' },
		categoryId: 'processor',
		categoryLabel: categoryLabels.processor,
		variants: available('Box', 'Tray'),
		rating: 4.8,
		reviewCount: 186,
		salesCount: 624,
		stock: 18
	},
	{
		id: 'arunika-p7-1470',
		title: (locale) => m.product_arunika_p7_1470({}, { locale }),
		slug: 'arunika-p7-1470',
		images: [...productImages.processor],
		price: { amount: 5499000, currency: 'IDR' },
		categoryId: 'processor',
		categoryLabel: categoryLabels.processor,
		variants: available('Box'),
		rating: 4.9,
		reviewCount: 94,
		salesCount: 287,
		stock: 9
	},
	{
		id: 'cakra-r5-760',
		title: (locale) => m.product_cakra_r5_760({}, { locale }),
		slug: 'cakra-r5-760',
		images: [...productImages.processor],
		price: { amount: 3349000, currency: 'IDR' },
		compareAtPrice: { amount: 3599000, currency: 'IDR' },
		categoryId: 'processor',
		categoryLabel: categoryLabels.processor,
		variants: available('Box', 'Tray'),
		rating: 4.7,
		reviewCount: 138,
		salesCount: 451,
		stock: 14
	},
	{
		id: 'b760m-studio-wifi',
		title: (locale) => m.product_b760m_studio_wifi({}, { locale }),
		slug: 'b760m-studio-wifi',
		images: [...productImages.motherboard],
		price: { amount: 2599000, currency: 'IDR' },
		categoryId: 'motherboard',
		categoryLabel: categoryLabels.motherboard,
		variants: available('DDR4', 'DDR5'),
		rating: 4.7,
		reviewCount: 72,
		salesCount: 233,
		stock: 11
	},
	{
		id: 'b650m-creator-wifi',
		title: (locale) => m.product_b650m_creator_wifi({}, { locale }),
		slug: 'b650m-creator-wifi',
		images: [...productImages.motherboard],
		price: { amount: 2999000, currency: 'IDR' },
		compareAtPrice: { amount: 3299000, currency: 'IDR' },
		categoryId: 'motherboard',
		categoryLabel: categoryLabels.motherboard,
		variants: available('WiFi'),
		rating: 4.8,
		reviewCount: 61,
		salesCount: 194,
		stock: 8
	},
	{
		id: 'z790-pro-workstation',
		title: (locale) => m.product_z790_pro_workstation({}, { locale }),
		slug: 'z790-pro-workstation',
		images: [...productImages.motherboard],
		price: { amount: 5799000, currency: 'IDR' },
		categoryId: 'motherboard',
		categoryLabel: categoryLabels.motherboard,
		variants: available('WiFi'),
		rating: 4.9,
		reviewCount: 38,
		salesCount: 91,
		stock: 5
	},
	{
		id: 'arcadia-g760-8gb',
		title: (locale) => m.product_arcadia_g760_8gb({}, { locale }),
		slug: 'arcadia-g760-8gb',
		images: [...productImages.graphicsCard],
		price: { amount: 5299000, currency: 'IDR' },
		compareAtPrice: { amount: 5799000, currency: 'IDR' },
		categoryId: 'graphics-card',
		categoryLabel: categoryLabels['graphics-card'],
		variants: available('Dual Fan'),
		rating: 4.8,
		reviewCount: 115,
		salesCount: 342,
		stock: 12
	},
	{
		id: 'arcadia-g770-12gb',
		title: (locale) => m.product_arcadia_g770_12gb({}, { locale }),
		slug: 'arcadia-g770-12gb',
		images: [...productImages.graphicsCard],
		price: { amount: 7899000, currency: 'IDR' },
		categoryId: 'graphics-card',
		categoryLabel: categoryLabels['graphics-card'],
		variants: available('Triple Fan'),
		rating: 4.9,
		reviewCount: 83,
		salesCount: 221,
		stock: 7
	},
	{
		id: 'lumina-x780-16gb',
		title: (locale) => m.product_lumina_x780_16gb({}, { locale }),
		slug: 'lumina-x780-16gb',
		images: [...productImages.graphicsCard],
		price: { amount: 10499000, currency: 'IDR' },
		categoryId: 'graphics-card',
		categoryLabel: categoryLabels['graphics-card'],
		variants: available('Triple Fan'),
		rating: 4.7,
		reviewCount: 47,
		salesCount: 126,
		stock: 4
	},
	{
		id: 'veloce-ddr5-16gb',
		title: (locale) => m.product_veloce_ddr5_16gb({}, { locale }),
		slug: 'veloce-ddr5-16gb',
		images: [...productImages.memory],
		price: { amount: 749000, currency: 'IDR' },
		categoryId: 'memory',
		categoryLabel: categoryLabels.memory,
		variants: available('Black', 'White'),
		rating: 4.8,
		reviewCount: 204,
		salesCount: 712,
		stock: 32
	},
	{
		id: 'veloce-ddr5-32gb',
		title: (locale) => m.product_veloce_ddr5_32gb({}, { locale }),
		slug: 'veloce-ddr5-32gb',
		images: [...productImages.memory],
		price: { amount: 1599000, currency: 'IDR' },
		compareAtPrice: { amount: 1749000, currency: 'IDR' },
		categoryId: 'memory',
		categoryLabel: categoryLabels.memory,
		variants: available('Black', 'White'),
		rating: 4.9,
		reviewCount: 156,
		salesCount: 528,
		stock: 24
	},
	{
		id: 'compact-ddr4-16gb',
		title: (locale) => m.product_compact_ddr4_16gb({}, { locale }),
		slug: 'compact-ddr4-16gb',
		images: [...productImages.memory],
		price: { amount: 619000, currency: 'IDR' },
		categoryId: 'memory',
		categoryLabel: categoryLabels.memory,
		variants: available('Desktop', 'SODIMM'),
		rating: 4.7,
		reviewCount: 193,
		salesCount: 804,
		stock: 41
	},
	{
		id: 'swift-nvme-1tb',
		title: (locale) => m.product_swift_nvme_1tb({}, { locale }),
		slug: 'swift-nvme-1tb',
		images: [...productImages.storage],
		price: { amount: 1049000, currency: 'IDR' },
		compareAtPrice: { amount: 1199000, currency: 'IDR' },
		categoryId: 'storage',
		categoryLabel: categoryLabels.storage,
		variants: available('With Heatsink', 'Without Heatsink'),
		rating: 4.9,
		reviewCount: 241,
		salesCount: 962,
		stock: 38
	},
	{
		id: 'swift-nvme-2tb',
		title: (locale) => m.product_swift_nvme_2tb({}, { locale }),
		slug: 'swift-nvme-2tb',
		images: [...productImages.storage],
		price: { amount: 1899000, currency: 'IDR' },
		categoryId: 'storage',
		categoryLabel: categoryLabels.storage,
		variants: available('With Heatsink', 'Without Heatsink'),
		rating: 4.8,
		reviewCount: 128,
		salesCount: 416,
		stock: 19
	},
	{
		id: 'archive-sata-1tb',
		title: (locale) => m.product_archive_sata_1tb({}, { locale }),
		slug: 'archive-sata-1tb',
		images: [...productImages.storage],
		price: { amount: 899000, currency: 'IDR' },
		categoryId: 'storage',
		categoryLabel: categoryLabels.storage,
		variants: available('2.5 inch'),
		rating: 4.7,
		reviewCount: 179,
		salesCount: 647,
		stock: 27
	},
	{
		id: 'stablepower-550w',
		title: (locale) => m.product_stablepower_550w({}, { locale }),
		slug: 'stablepower-550w',
		images: [...productImages.powerSupply],
		price: { amount: 799000, currency: 'IDR' },
		categoryId: 'power-supply',
		categoryLabel: categoryLabels['power-supply'],
		variants: available('Non Modular'),
		rating: 4.7,
		reviewCount: 97,
		salesCount: 358,
		stock: 16
	},
	{
		id: 'stablepower-650w',
		title: (locale) => m.product_stablepower_650w({}, { locale }),
		slug: 'stablepower-650w',
		images: [...productImages.powerSupply],
		price: { amount: 1249000, currency: 'IDR' },
		compareAtPrice: { amount: 1399000, currency: 'IDR' },
		categoryId: 'power-supply',
		categoryLabel: categoryLabels['power-supply'],
		variants: available('Full Modular'),
		rating: 4.8,
		reviewCount: 126,
		salesCount: 409,
		stock: 13
	},
	{
		id: 'stablepower-850w',
		title: (locale) => m.product_stablepower_850w({}, { locale }),
		slug: 'stablepower-850w',
		images: [...productImages.powerSupply],
		price: { amount: 1849000, currency: 'IDR' },
		categoryId: 'power-supply',
		categoryLabel: categoryLabels['power-supply'],
		variants: available('Full Modular'),
		rating: 4.9,
		reviewCount: 76,
		salesCount: 208,
		stock: 8
	},
	{
		id: 'airframe-m1',
		title: (locale) => m.product_airframe_m1({}, { locale }),
		slug: 'airframe-m1',
		images: [...productImages.pcCase],
		price: { amount: 849000, currency: 'IDR' },
		categoryId: 'pc-case',
		categoryLabel: categoryLabels['pc-case'],
		variants: available('Black', 'White'),
		rating: 4.7,
		reviewCount: 88,
		salesCount: 297,
		stock: 15
	},
	{
		id: 'studio-c2',
		title: (locale) => m.product_studio_c2({}, { locale }),
		slug: 'studio-c2',
		images: [...productImages.pcCase],
		price: { amount: 1099000, currency: 'IDR' },
		compareAtPrice: { amount: 1249000, currency: 'IDR' },
		categoryId: 'pc-case',
		categoryLabel: categoryLabels['pc-case'],
		variants: available('Black', 'Silver'),
		rating: 4.8,
		reviewCount: 69,
		salesCount: 215,
		stock: 10
	},
	{
		id: 'panorama-g3',
		title: (locale) => m.product_panorama_g3({}, { locale }),
		slug: 'panorama-g3',
		images: [...productImages.pcCase],
		price: { amount: 1599000, currency: 'IDR' },
		categoryId: 'pc-case',
		categoryLabel: categoryLabels['pc-case'],
		variants: available('Black', 'White'),
		rating: 4.9,
		reviewCount: 54,
		salesCount: 164,
		stock: 6
	},
	{
		id: 'workmate-14',
		title: (locale) => m.product_workmate_14({}, { locale }),
		slug: 'workmate-14',
		images: [...productImages.notebook],
		price: { amount: 7499000, currency: 'IDR' },
		compareAtPrice: { amount: 7999000, currency: 'IDR' },
		categoryId: 'notebook',
		categoryLabel: categoryLabels.notebook,
		variants: available('8GB / 512GB', '16GB / 512GB'),
		rating: 4.7,
		reviewCount: 102,
		salesCount: 278,
		stock: 12
	},
	{
		id: 'creator-15',
		title: (locale) => m.product_creator_15({}, { locale }),
		slug: 'creator-15',
		images: [...productImages.notebook],
		price: { amount: 12499000, currency: 'IDR' },
		categoryId: 'notebook',
		categoryLabel: categoryLabels.notebook,
		variants: available('16GB / 1TB', '32GB / 1TB'),
		rating: 4.8,
		reviewCount: 73,
		salesCount: 181,
		stock: 7
	},
	{
		id: 'gamebook-16',
		title: (locale) => m.product_gamebook_16({}, { locale }),
		slug: 'gamebook-16',
		images: [...productImages.notebook],
		price: { amount: 16999000, currency: 'IDR' },
		compareAtPrice: { amount: 18499000, currency: 'IDR' },
		categoryId: 'notebook',
		categoryLabel: categoryLabels.notebook,
		variants: available('16GB / 1TB', '32GB / 1TB'),
		rating: 4.9,
		reviewCount: 68,
		salesCount: 149,
		stock: 5
	}
];

export function createProducts(locale: StorefrontLocale): Product[] {
	return productSeeds.map(({ title, categoryLabel, variants, ...product }) => ({
		...product,
		title: title(locale),
		categoryLabel: categoryLabel(locale),
		variants: variants.map((variant) => ({ ...variant })),
		images: [...product.images]
	}));
}

export const products = createProducts('en');
