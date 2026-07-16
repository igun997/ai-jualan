<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import StorefrontFooter from '$lib/components/storefront/StorefrontFooter.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Trust footer',
		component: StorefrontFooter,
		tags: ['autodocs'],
		args: {
			ariaLabel: 'Storefront information',
			promisesLabel: 'Store promises',
			legalLabel: 'Legal',
			support: {
				title: 'Need a second opinion?',
				description:
					'Part compatibility, performance targets, and delivery questions answered by people.'
			},
			promises: [
				{
					id: 'delivery',
					title: 'Tracked nationwide delivery',
					description: 'Transparent delivery estimates before payment.'
				},
				{
					id: 'warranty',
					title: 'Warranty support',
					description: 'Clear hardware coverage and return guidance.'
				},
				{
					id: 'payments',
					title: 'Secure payments',
					description: 'Verified payment methods for every order.'
				},
				{
					id: 'support',
					title: 'Build support',
					description: 'Ask an expert before you choose parts.'
				}
			],
			linkGroups: [
				{
					label: 'Shop',
					links: [
						{ label: 'Laptops', href: '/collections?category=laptops' },
						{ label: 'Desktop PCs', href: '/collections?category=desktops' }
					]
				},
				{
					label: 'Support',
					links: [
						{ label: 'Delivery and warranty', href: '/help/delivery-and-warranty' },
						{ label: 'Build advice', href: '/help/build-advice' }
					]
				}
			],
			paymentLabels: ['Bank transfer', 'Card', 'E-wallet'],
			contact: { label: 'Talk to PC support', href: '/help/contact' },
			legalLinks: [
				{ label: 'Privacy', href: '/privacy' },
				{ label: 'Terms', href: '/terms' }
			],
			copyright: '© 2026 Svelte Shopframe'
		}
	});
</script>

<Story name="Desktop" />
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }} />
