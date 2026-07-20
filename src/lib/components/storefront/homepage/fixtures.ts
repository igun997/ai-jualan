import { createProducts, productImages } from '$lib/components/storefront/fixtures';
import { m } from '$lib/paraglide/messages';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
import type { HomepageCategory, HomepageData } from './types';

interface CategoryFixture {
	id: string;
	label: string;
	image: string;
	imageAlt: string;
}

function createCategories(locale: StorefrontLocale): CategoryFixture[] {
	return [
		{
			id: 'processor',
			label: m.product_category_processor({}, { locale }),
			image: productImages.processor[0],
			imageAlt: m.homepage_category_processor_alt({}, { locale })
		},
		{
			id: 'motherboard',
			label: m.product_category_motherboard({}, { locale }),
			image: productImages.motherboard[0],
			imageAlt: m.homepage_category_motherboard_alt({}, { locale })
		},
		{
			id: 'graphics-card',
			label: m.product_category_graphics_card({}, { locale }),
			image: productImages.graphicsCard[0],
			imageAlt: m.homepage_category_graphics_card_alt({}, { locale })
		},
		{
			id: 'memory',
			label: m.product_category_memory({}, { locale }),
			image: productImages.memory[0],
			imageAlt: m.homepage_category_memory_alt({}, { locale })
		},
		{
			id: 'storage',
			label: m.product_category_storage({}, { locale }),
			image: productImages.storage[0],
			imageAlt: m.homepage_category_storage_alt({}, { locale })
		},
		{
			id: 'power-supply',
			label: m.product_category_power_supply({}, { locale }),
			image: productImages.powerSupply[0],
			imageAlt: m.homepage_category_power_supply_alt({}, { locale })
		},
		{
			id: 'pc-case',
			label: m.product_category_pc_case({}, { locale }),
			image: productImages.pcCase[0],
			imageAlt: m.homepage_category_pc_case_alt({}, { locale })
		},
		{
			id: 'notebook',
			label: m.product_category_notebook({}, { locale }),
			image: productImages.notebook[0],
			imageAlt: m.homepage_category_notebook_alt({}, { locale })
		}
	];
}

export function createHomepageFixture(locale: StorefrontLocale): HomepageData {
	const products = createProducts(locale);
	const categoryFixtures = createCategories(locale);
	const categories: HomepageCategory[] = categoryFixtures.map((category) => ({
		label: category.label,
		href: `/collections/${category.id}`,
		image: category.image,
		imageAlt: category.imageAlt
	}));

	return {
		meta: {
			title: m.homepage_meta_title({}, { locale }),
			description: m.homepage_meta_description({}, { locale }),
			canonicalPath: '/',
			openGraphImage: productImages.pcCase[0]
		},
		navigation: {
			logo: { label: 'Svelte Shopframe', href: '/' },
			categories: categoryFixtures.map((category) => ({
				label: category.label,
				links: [{ label: category.label, href: `/collections/${category.id}` }]
			})),
			mobileItems: [
				{ label: m.nav_home({}, { locale }), href: '/' },
				{ label: m.nav_shop({}, { locale }), href: '/collections' },
				{ label: m.nav_search({}, { locale }), href: '/search' },
				{ label: m.nav_cart({}, { locale }), href: '/cart' },
				{ label: m.nav_account({}, { locale }), href: '/account' }
			],
			helpItems: [
				{
					label: m.homepage_nav_delivery_returns({}, { locale }),
					href: '/help/delivery-and-returns'
				},
				{ label: m.homepage_nav_contact_support({}, { locale }), href: '/help/contact' }
			],
			accountHref: '/account',
			searchHref: '/search'
		},
		heroSlides: [
			{
				id: 'build-with-confidence',
				overline: m.homepage_hero_one_overline({}, { locale }),
				title: m.homepage_hero_one_title({}, { locale }),
				description: m.homepage_hero_one_description({}, { locale }),
				image: productImages.motherboard[0],
				href: '/collections/processor',
				cta: m.homepage_hero_one_cta({}, { locale })
			},
			{
				id: 'ready-for-work-and-play',
				overline: m.homepage_hero_two_overline({}, { locale }),
				title: m.homepage_hero_two_title({}, { locale }),
				description: m.homepage_hero_two_description({}, { locale }),
				image: productImages.notebook[0],
				href: '/collections/notebook',
				cta: m.homepage_hero_two_cta({}, { locale })
			}
		],
		promo: {
			label: m.homepage_promo({}, { locale }),
			href: '/help/delivery-and-returns'
		},
		categoryTitle: m.homepage_category_title({}, { locale }),
		categories,
		productRails: [
			{
				id: 'featured',
				title: m.homepage_featured_title({}, { locale }),
				products: products.slice(0, 12)
			},
			{
				id: 'best-selling',
				title: m.homepage_recent_title({}, { locale }),
				products: [...products]
					.sort((left, right) => right.salesCount - left.salesCount)
					.slice(0, 12)
			}
		],
		editorialStories: [
			{
				id: 'compatibility-first',
				overline: m.homepage_editorial_overline({}, { locale }),
				title: m.homepage_editorial_title({}, { locale }),
				description: m.homepage_editorial_description({}, { locale }),
				image: productImages.pcCase[0],
				imageAlt: m.homepage_editorial_alt({}, { locale }),
				href: '/collections/processor',
				cta: m.homepage_editorial_cta({}, { locale }),
				reversed: true
			}
		],
		servicePromises: [
			{
				id: 'delivery',
				icon: 'delivery',
				title: m.homepage_service_delivery_title({}, { locale }),
				description: m.homepage_service_delivery_description({}, { locale })
			},
			{
				id: 'returns',
				icon: 'returns',
				title: m.homepage_service_returns_title({}, { locale }),
				description: m.homepage_service_returns_description({}, { locale })
			},
			{
				id: 'support',
				icon: 'support',
				title: m.homepage_service_support_title({}, { locale }),
				description: m.homepage_service_support_description({}, { locale })
			}
		],
		newsletter: {
			title: m.homepage_newsletter_title({}, { locale }),
			description: m.homepage_newsletter_description({}, { locale }),
			placeholder: m.homepage_newsletter_placeholder({}, { locale }),
			invalidEmailMessage: m.homepage_newsletter_invalid({}, { locale }),
			submitLabel: m.homepage_newsletter_submit({}, { locale }),
			successMessage: m.homepage_newsletter_success({}, { locale })
		}
	};
}

export const homepageFixture = createHomepageFixture('en');
