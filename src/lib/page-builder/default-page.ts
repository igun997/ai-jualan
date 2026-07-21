import type { BuilderDocument } from 'svelte-page-builder';

/**
 * Default storefront landing page assembled entirely from builder blocks:
 * SiteNav → LandingHero → AnimatedArticle → FeatureGrid(FeatureCard×3) →
 * CTABanner → SiteFooter. All imagery uses picsum; every block is responsive.
 */
export const defaultPage: BuilderDocument = {
	version: 1,
	root: [
		{
			id: 'nav',
			type: 'SiteNav',
			props: {
				brand: 'Shopframe',
				brandHref: '/',
				links: 'Shop|/shop, Collections|/collections, About|/about',
				ctaLabel: 'Cart',
				ctaHref: '/cart'
			}
		},
		{
			id: 'hero',
			type: 'LandingHero',
			props: {
				overline: 'New collection',
				title: 'Build landing pages visually',
				description:
					'Compose storefront-styled sections from reusable blocks, then publish without touching code.',
				ctaLabel: 'Shop now',
				ctaHref: '#',
				image: 'https://picsum.photos/seed/hero/800/600',
				imageAlt: 'Hero image',
				reversed: false,
				padding: '48px 24px'
			}
		},
		{
			id: 'article',
			type: 'AnimatedArticle',
			props: {
				overline: 'Editorial',
				title: 'A story worth telling',
				body: 'Pair motion with editorial imagery to give your storefront a premium, magazine-like feel. Sections fade and lift into view on scroll for a polished first impression.',
				image: 'https://picsum.photos/seed/article/800/600',
				imageAlt: 'Editorial image',
				ctaLabel: 'Read more',
				ctaHref: '#',
				reversed: false,
				padding: '24px'
			}
		},
		{
			id: 'features',
			type: 'FeatureGrid',
			props: {
				overline: 'Why choose us',
				heading: 'Everything you need to sell online',
				subheading: 'Reusable, responsive blocks that stay on-brand out of the box.',
				columns: 3,
				padding: '24px'
			},
			slots: {
				items: [
					{
						id: 'feature-delivery',
						type: 'FeatureCard',
						props: {
							title: 'Fast delivery',
							description: 'Free shipping on orders over $50.',
							image: 'https://picsum.photos/seed/delivery/640/360',
							imageAlt: 'Delivery'
						}
					},
					{
						id: 'feature-returns',
						type: 'FeatureCard',
						props: {
							title: 'Easy returns',
							description: '30-day hassle-free returns on everything.',
							image: 'https://picsum.photos/seed/returns/640/360',
							imageAlt: 'Returns'
						}
					},
					{
						id: 'feature-support',
						type: 'FeatureCard',
						props: {
							title: '24/7 support',
							description: 'Talk to a human whenever you need help.',
							image: 'https://picsum.photos/seed/support/640/360',
							imageAlt: 'Support'
						}
					}
				]
			}
		},
		{
			id: 'cta',
			type: 'CTABanner',
			props: {
				title: 'Ready to get started?',
				description: 'Join thousands of shoppers today.',
				ctaLabel: 'Get started',
				ctaHref: '#',
				tone: 'primary',
				margin: '24px 0'
			}
		},
		{
			id: 'footer',
			type: 'SiteFooter',
			props: {
				brand: 'Shopframe',
				tagline: 'Beautiful storefronts, built visually.',
				links: 'Shop|/shop, About|/about, Contact|/contact, Privacy|/privacy',
				copyright: '© 2026 Shopframe. All rights reserved.'
			}
		}
	]
};
