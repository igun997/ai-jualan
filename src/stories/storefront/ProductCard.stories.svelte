<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ProductCard from '$lib/components/storefront/product/ProductCard.svelte';
	import { products } from '$lib/components/storefront/fixtures';

	const { Story } = defineMeta({
		title: 'Storefront/Product card',
		component: ProductCard,
		tags: ['autodocs'],
		args: {
			product: products[0],
			productHref: () => '#',
			onAddToCart: () => {},
			onSelect: () => {}
		},
		argTypes: { onAddToCart: { action: 'add to cart' }, onSelect: { action: 'select product' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Default"><div class="w-72 p-4"><ProductCard product={products[0]} /></div></Story>
<Story name="Sold out"><div class="w-72 p-4"><ProductCard product={products[1]} /></div></Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="w-72 p-4"><ProductCard product={products[0]} /></div></Story
>
