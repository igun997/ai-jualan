<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import StorefrontNav from '$lib/components/storefront/StorefrontNav.svelte';
	import { cartActions } from '$lib/stores/cart';
	const categories = [
		{
			label: 'Women',
			links: [
				{ label: 'New arrivals', href: '#' },
				{ label: 'Shoes', href: '#' }
			]
		},
		{
			label: 'Men',
			links: [
				{ label: 'Clothing', href: '#' },
				{ label: 'Accessories', href: '#' }
			]
		},
		{ label: 'Home', links: [{ label: 'Decor', href: '#' }] },
		{ label: 'Sale', links: [{ label: 'Last chance', href: '#' }] }
	];
	const mobileItems = [
		{ label: 'Home', href: '#' },
		{ label: 'Shop', href: '#' },
		{ label: 'Search', href: '#' },
		{ label: 'Cart', href: '#' },
		{ label: 'Account', href: '#' }
	];
	const helpItems = [
		{ label: 'Help center', href: '#' },
		{ label: 'Contact support', href: '#' }
	];
	const brands = [
		{ id: '1', name: 'Northline', href: '#' },
		{ id: '2', name: 'Atelier', href: '#' }
	];
	const products = [
		{
			id: '1',
			name: 'Canvas Weekender',
			price: '$129',
			image:
				'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=80&q=80',
			href: '#'
		},
		{
			id: '2',
			name: 'Everyday Sneaker',
			price: '$98',
			image:
				'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=80&q=80',
			href: '#'
		}
	];
	cartActions.add({
		id: 'canvas-weekender',
		name: 'Canvas Weekender',
		price: 129,
		image:
			'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=80&q=80'
	});
	const defaultArgs = {
		logo: { label: 'Svelte Shopframe', href: '#' },
		categories,
		mobileItems,
		helpItems,
		brands,
		products,
		cartCount: 2,
		searchHref: '#',
		accountHref: '#'
	};
	const { Story } = defineMeta({
		title: 'Storefront/Navigation',
		component: StorefrontNav,
		tags: ['autodocs'],
		args: defaultArgs,
		argTypes: {
			cartCount: { control: { type: 'number', min: 0 } },
			searchHref: { control: 'text' },
			accountHref: { control: 'text' },
			onSearch: { action: 'search' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Desktop"
	><StorefrontNav
		logo={{ label: 'Svelte Shopframe', href: '#' }}
		{categories}
		{mobileItems}
		{helpItems}
		cartCount={2}
	/></Story
>
<Story name="Search results"
	><StorefrontNav
		logo={{ label: 'Svelte Shopframe', href: '#' }}
		{categories}
		{mobileItems}
		{helpItems}
		{brands}
		{products}
		cartCount={2}
	/></Story
>
<Story name="Mobile dock"
	><div class="min-h-80">
		<StorefrontNav
			logo={{ label: 'Svelte Shopframe', href: '#' }}
			{mobileItems}
			{helpItems}
			cartCount={2}
		/>
	</div></Story
>
