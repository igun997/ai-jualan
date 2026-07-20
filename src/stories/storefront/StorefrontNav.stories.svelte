<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import StorefrontNav from '$lib/components/storefront/StorefrontNav.svelte';
	import { formatMoney } from '$lib/components/storefront/domain';
	import { products as storefrontProducts } from '$lib/components/storefront/fixtures';
	import { homepageFixture } from '$lib/components/storefront/homepage/fixtures';
	import { cartActions } from '$lib/stores/cart';

	const categories = homepageFixture.navigation.categories;
	const mobileItems = homepageFixture.navigation.mobileItems;
	const helpItems = homepageFixture.navigation.helpItems;
	const brands = [
		{ id: 'arunika', name: 'Arunika', href: '#' },
		{ id: 'arcadia', name: 'Arcadia', href: '#' }
	];
	const products = storefrontProducts.slice(0, 2).map((product) => ({
		id: product.id,
		name: product.title,
		price: formatMoney(product.price),
		image: product.images[0]!,
		href: '#'
	}));
	const cartProduct = storefrontProducts[0]!;
	cartActions.clear();
	cartActions.add({
		product: cartProduct,
		variantId: cartProduct.variants[0]?.id,
		quantity: 2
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

<Story name="Desktop">
	<StorefrontNav
		logo={{ label: 'Svelte Shopframe', href: '#' }}
		{categories}
		{mobileItems}
		{helpItems}
		cartCount={2}
	/>
</Story>
<Story name="Search results">
	<StorefrontNav
		logo={{ label: 'Svelte Shopframe', href: '#' }}
		{categories}
		{mobileItems}
		{helpItems}
		{brands}
		{products}
		cartCount={2}
	/>
</Story>
<Story name="Mobile dock">
	<div class="min-h-80">
		<StorefrontNav
			logo={{ label: 'Svelte Shopframe', href: '#' }}
			{mobileItems}
			{helpItems}
			cartCount={2}
		/>
	</div>
</Story>
