import { m } from '$lib/paraglide/messages';
import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
import { createProducts, productImages } from '$lib/components/storefront/fixtures';
import type { HomepageData } from './types';

export function createHomepageFixture(locale: StorefrontLocale): HomepageData {
	const products = createProducts(locale);

	return {
		meta: {
			title: m.homepage_meta_title({}, { locale }),
			description: m.homepage_meta_description({}, { locale }),
			canonicalPath: '/',
			openGraphImage:
				'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85'
		},
		navigation: {
			logo: { label: 'Svelte Shopframe', href: '/' },
			categories: [
				{
					label: m.homepage_nav_travel({}, { locale }),
					links: [
						{
							label: m.homepage_nav_weekenders({}, { locale }),
							href: '/collections?category=laptops'
						}
					]
				},
				{
					label: m.homepage_nav_footwear({}, { locale }),
					links: [
						{
							label: m.homepage_nav_everyday_sneakers({}, { locale }),
							href: '/collections?category=desktops'
						}
					]
				}
			],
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
				id: 'weekend-ready',
				overline: m.homepage_hero_one_overline({}, { locale }),
				title: m.homepage_hero_one_title({}, { locale }),
				description: m.homepage_hero_one_description({}, { locale }),
				image:
					'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=85',
				href: '/collections?category=laptops',
				cta: m.homepage_hero_one_cta({}, { locale })
			},
			{
				id: 'everyday-rhythm',
				overline: m.homepage_hero_two_overline({}, { locale }),
				title: m.homepage_hero_two_title({}, { locale }),
				description: m.homepage_hero_two_description({}, { locale }),
				image:
					'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1600&q=85',
				href: '/collections?category=desktops',
				cta: m.homepage_hero_two_cta({}, { locale })
			}
		],
		promo: {
			label: m.homepage_promo({}, { locale }),
			href: '/help/delivery-and-returns'
		},
		categoryTitle: m.homepage_category_title({}, { locale }),
		categories: [
			{
				label: m.homepage_nav_travel({}, { locale }),
				href: '/collections?category=laptops',
				image: productImages.laptop[0],
				imageAlt: m.homepage_category_travel_alt({}, { locale })
			},
			{
				label: m.homepage_nav_footwear({}, { locale }),
				href: '/collections?category=desktops',
				image: productImages.desktop[0],
				imageAlt: m.homepage_category_footwear_alt({}, { locale })
			}
		],
		productRails: [
			{ id: 'featured', title: m.homepage_featured_title({}, { locale }), products },
			{
				id: 'recently-viewed',
				title: m.homepage_recent_title({}, { locale }),
				products: [...products].reverse()
			}
		],
		editorialStories: [
			{
				id: 'craft',
				overline: m.homepage_editorial_overline({}, { locale }),
				title: m.homepage_editorial_title({}, { locale }),
				description: m.homepage_editorial_description({}, { locale }),
				image:
					'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85',
				imageAlt: m.homepage_editorial_alt({}, { locale }),
				href: '/collections/everyday',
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
		footer: {
			ariaLabel: m.footer_aria_label({}, { locale }),
			promisesLabel: m.homepage_promises_label({}, { locale }),
			legalLabel: m.footer_legal_label({}, { locale }),
			promises: [
				{
					id: 'delivery',
					title: m.homepage_service_delivery_title({}, { locale }),
					description: m.homepage_service_delivery_description({}, { locale })
				},
				{
					id: 'warranty',
					title: m.homepage_service_returns_title({}, { locale }),
					description: m.homepage_service_returns_description({}, { locale })
				},
				{
					id: 'payments',
					title: m.footer_payments_title({}, { locale }),
					description: m.footer_payments_description({}, { locale })
				},
				{
					id: 'support',
					title: m.homepage_service_support_title({}, { locale }),
					description: m.homepage_service_support_description({}, { locale })
				}
			],
			linkGroups: [
				{
					label: m.footer_shop_label({}, { locale }),
					links: [
						{ label: m.homepage_nav_travel({}, { locale }), href: '/collections?category=laptops' },
						{
							label: m.homepage_nav_footwear({}, { locale }),
							href: '/collections?category=desktops'
						}
					]
				},
				{
					label: m.footer_support_label({}, { locale }),
					links: [
						{
							label: m.homepage_nav_delivery_returns({}, { locale }),
							href: '/help/delivery-and-returns'
						},
						{ label: m.homepage_nav_contact_support({}, { locale }), href: '/help/contact' }
					]
				}
			],
			paymentLabels: [
				m.footer_payment_bank_transfer({}, { locale }),
				m.footer_payment_card({}, { locale }),
				m.footer_payment_ewallet({}, { locale })
			],
			support: {
				title: m.footer_support_title({}, { locale }),
				description: m.footer_support_description({}, { locale })
			},
			contact: { label: m.footer_contact_label({}, { locale }), href: '/help/contact' },
			legalLinks: [
				{ label: m.footer_privacy_label({}, { locale }), href: '/privacy' },
				{ label: m.footer_terms_label({}, { locale }), href: '/terms' }
			],
			copyright: `© ${new Date().getFullYear()} Svelte Shopframe`
		},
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
