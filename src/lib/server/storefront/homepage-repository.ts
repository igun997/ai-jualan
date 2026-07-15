import { products } from '$lib/components/storefront/fixtures';
import type { HomepageData } from '$lib/components/storefront/homepage/types';

export interface HomepageRepository {
	getHomepage(): Promise<HomepageData>;
}

const homepage: HomepageData = {
	meta: {
		title: 'AI Jualan | Considered products for everyday life',
		description:
			'Discover considered products with clear pricing, reliable delivery, and calm purchase decisions.',
		canonicalPath: '/',
		openGraphImage:
			'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85'
	},
	navigation: {
		logo: { label: 'AI Jualan', href: '/' },
		categories: [
			{
				label: 'Travel',
				links: [{ label: 'Weekenders', href: '/collections/travel' }]
			},
			{
				label: 'Footwear',
				links: [{ label: 'Everyday sneakers', href: '/collections/footwear' }]
			}
		],
		mobileItems: [
			{ label: 'Home', href: '/' },
			{ label: 'Shop', href: '/collections' },
			{ label: 'Search', href: '/search' },
			{ label: 'Cart', href: '/cart' },
			{ label: 'Account', href: '/account' }
		],
		helpItems: [
			{ label: 'Delivery and returns', href: '/help/delivery-and-returns' },
			{ label: 'Contact support', href: '/help/contact' }
		],
		accountHref: '/account',
		searchHref: '/search'
	},
	heroSlides: [
		{
			id: 'weekend-ready',
			overline: 'Weekend ready',
			title: 'Make room for unplanned days.',
			description:
				'Practical objects selected for travel, slower mornings, and plans that change shape.',
			image:
				'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1600&q=85',
			href: '/collections/travel',
			cta: 'Explore travel'
		},
		{
			id: 'everyday-rhythm',
			overline: 'Everyday rhythm',
			title: 'Useful things, quietly well made.',
			description: 'A concise edit of daily essentials with clear detail before you decide.',
			image:
				'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
			href: '/collections/everyday',
			cta: 'Shop everyday'
		}
	],
	promo: {
		label: 'Complimentary delivery on orders over Rp1.000.000',
		href: '/help/delivery-and-returns'
	},
	categories: [
		{
			label: 'Travel',
			href: '/collections/travel',
			image:
				'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
			imageAlt: 'Canvas weekender bag for travel'
		},
		{
			label: 'Footwear',
			href: '/collections/footwear',
			image:
				'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
			imageAlt: 'Red everyday sneaker'
		}
	],
	productRails: [
		{ id: 'featured', title: 'Made for the way you move', products },
		{
			id: 'recently-viewed',
			title: 'Return to considered choices',
			products: [...products].reverse()
		}
	],
	editorialStories: [
		{
			id: 'craft',
			overline: 'Considered materials',
			title: 'Details worth noticing.',
			description:
				'See construction, material, and care information before a product earns its place.',
			image:
				'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85',
			imageAlt: 'Sunlit room with considered everyday objects',
			href: '/collections/everyday',
			cta: 'See everyday objects',
			reversed: true
		}
	],
	servicePromises: [
		{
			id: 'delivery',
			icon: 'delivery',
			title: 'Delivery explained',
			description: 'Clear delivery options appear before checkout.'
		},
		{
			id: 'returns',
			icon: 'returns',
			title: 'Returns without guesswork',
			description: 'Review the return window and item conditions before you buy.'
		},
		{
			id: 'support',
			icon: 'support',
			title: 'Help when you need it',
			description: 'Support information stays close to product and order decisions.'
		}
	],
	newsletter: {
		title: 'A quieter kind of product note.',
		description: 'New collections, thoughtful arrivals, and useful guides, sent occasionally.',
		placeholder: 'Email address',
		invalidEmailMessage: 'Enter a valid email address.',
		submitLabel: 'Join the list',
		successMessage: 'You are on the list. Watch your inbox for the next considered edit.'
	}
};

const fixtureHomepageRepository: HomepageRepository = {
	async getHomepage() {
		return homepage;
	}
};

export const getHomepage = () => fixtureHomepageRepository.getHomepage();
