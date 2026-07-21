import { createBuilderConfig } from 'svelte-page-builder';
import LandingHero from '$lib/components/builder/LandingHero.svelte';
import FeatureGrid from '$lib/components/builder/FeatureGrid.svelte';
import FeatureCard from '$lib/components/builder/FeatureCard.svelte';
import CTABanner from '$lib/components/builder/CTABanner.svelte';
import SiteNav from '$lib/components/builder/SiteNav.svelte';
import SiteFooter from '$lib/components/builder/SiteFooter.svelte';
import AnimatedArticle from '$lib/components/builder/AnimatedArticle.svelte';

/**
 * Shared page-builder config.
 *
 * Built-in components (Heading, Text, Button, Image, Section, Columns) are
 * registered automatically by createBuilderConfig. On top of those we register
 * our own storefront landing blocks so they appear in the editor palette and
 * render identically through PageRenderer.
 *
 * Import this in both the editor route and the render route so the palette and
 * the runtime renderer stay in sync.
 */
export const builderConfig = createBuilderConfig({
	components: {
		SiteNav: {
			label: 'Site navigation',
			category: 'Storefront',
			component: SiteNav,
			defaultProps: {
				brand: 'Shopframe',
				brandHref: '/',
				links: 'Shop|/shop, Collections|/collections, About|/about',
				ctaLabel: 'Cart',
				ctaHref: '/cart'
			},
			fields: {
				brand: { type: 'text', label: 'Brand' },
				brandHref: { type: 'text', label: 'Brand link' },
				links: {
					type: 'textarea',
					label: 'Links',
					rows: 3,
					description: 'Comma-separated "Label|/href" pairs.'
				},
				ctaLabel: { type: 'text', label: 'CTA label' },
				ctaHref: { type: 'text', label: 'CTA link' }
			},
			canMove: false
		},
		AnimatedArticle: {
			label: 'Animated article',
			category: 'Storefront',
			component: AnimatedArticle,
			defaultProps: {
				overline: 'Editorial',
				title: 'A story worth telling',
				body: 'Pair motion with editorial imagery to give your storefront a premium, magazine-like feel.',
				image: 'https://picsum.photos/seed/article/800/600',
				imageAlt: 'Editorial image',
				ctaLabel: 'Read more',
				ctaHref: '#',
				reversed: false
			},
			fields: {
				overline: { type: 'text', label: 'Overline' },
				title: { type: 'text', label: 'Title' },
				body: { type: 'textarea', label: 'Body', rows: 4 },
				image: { type: 'image', label: 'Image' },
				imageAlt: { type: 'text', label: 'Image alt text' },
				ctaLabel: { type: 'text', label: 'CTA label' },
				ctaHref: { type: 'text', label: 'CTA link' },
				reversed: { type: 'boolean', label: 'Reverse layout' }
			}
		},
		SiteFooter: {
			label: 'Site footer',
			category: 'Storefront',
			component: SiteFooter,
			defaultProps: {
				brand: 'Shopframe',
				tagline: 'Beautiful storefronts, built visually.',
				links: 'Shop|/shop, About|/about, Contact|/contact, Privacy|/privacy',
				copyright: '© 2026 Shopframe. All rights reserved.'
			},
			fields: {
				brand: { type: 'text', label: 'Brand' },
				tagline: { type: 'textarea', label: 'Tagline', rows: 2 },
				links: {
					type: 'textarea',
					label: 'Links',
					rows: 3,
					description: 'Comma-separated "Label|/href" pairs.'
				},
				copyright: { type: 'text', label: 'Copyright' }
			},
			canMove: false
		},
		LandingHero: {
			label: 'Landing hero',
			category: 'Landing',
			component: LandingHero,
			defaultProps: {
				overline: 'New collection',
				title: 'Build landing pages visually',
				description:
					'Compose storefront-styled sections from reusable blocks, then publish without touching code.',
				ctaLabel: 'Shop now',
				ctaHref: '#',
				image: 'https://picsum.photos/seed/hero/800/600',
				imageAlt: 'Hero image',
				reversed: false
			},
			fields: {
				overline: { type: 'text', label: 'Overline' },
				title: { type: 'text', label: 'Title' },
				description: { type: 'textarea', label: 'Description', rows: 3 },
				ctaLabel: { type: 'text', label: 'CTA label' },
				ctaHref: { type: 'text', label: 'CTA link' },
				image: { type: 'image', label: 'Image' },
				imageAlt: { type: 'text', label: 'Image alt text' },
				reversed: { type: 'boolean', label: 'Reverse layout' }
			}
		},
		FeatureGrid: {
			label: 'Feature grid',
			category: 'Landing',
			component: FeatureGrid,
			defaultProps: {
				overline: 'Why choose us',
				heading: 'Everything you need to sell online',
				subheading: 'Reusable, responsive blocks that stay on-brand out of the box.',
				columns: 3
			},
			fields: {
				overline: { type: 'text', label: 'Overline' },
				heading: { type: 'text', label: 'Heading' },
				subheading: { type: 'textarea', label: 'Subheading', rows: 2 },
				columns: {
					type: 'radio',
					label: 'Columns',
					options: [
						{ label: 'Two', value: 2 },
						{ label: 'Three', value: 3 },
						{ label: 'Four', value: 4 }
					]
				}
			},
			slots: { items: { label: 'Cards', accepts: ['FeatureCard'] } }
		},
		FeatureCard: {
			label: 'Feature card',
			category: 'Landing',
			component: FeatureCard,
			defaultProps: {
				title: 'Fast delivery',
				description: 'Free shipping on orders over $50.',
				image: 'https://picsum.photos/seed/feat/640/360',
				imageAlt: 'Feature image'
			},
			fields: {
				title: { type: 'text', label: 'Title' },
				description: { type: 'textarea', label: 'Description', rows: 3 },
				image: { type: 'image', label: 'Image' },
				imageAlt: { type: 'text', label: 'Image alt text' }
			}
		},
		CTABanner: {
			label: 'CTA banner',
			category: 'Landing',
			component: CTABanner,
			defaultProps: {
				title: 'Ready to get started?',
				description: 'Join thousands of shoppers today.',
				ctaLabel: 'Get started',
				ctaHref: '#',
				tone: 'primary'
			},
			fields: {
				title: { type: 'text', label: 'Title' },
				description: { type: 'textarea', label: 'Description', rows: 3 },
				ctaLabel: { type: 'text', label: 'CTA label' },
				ctaHref: { type: 'text', label: 'CTA link' },
				tone: {
					type: 'select',
					label: 'Tone',
					options: [
						{ label: 'Primary', value: 'primary' },
						{ label: 'Secondary', value: 'secondary' }
					]
				}
			}
		}
	}
});
