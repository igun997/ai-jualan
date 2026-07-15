<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ProductRail from '$lib/components/storefront/homepage/ProductRail.svelte';
	import { products } from '$lib/components/storefront/fixtures';

	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Product rail',
		component: ProductRail,
		tags: ['autodocs'],
		args: {
			rail: {
				id: 'featured',
				title: 'Made for the way you move',
				products: [...products, ...products]
			}
		},
		argTypes: { onAddToCart: { action: 'add to cart' }, onSelect: { action: 'select product' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"
	><div class="p-6">
		<ProductRail
			rail={{
				id: 'featured',
				title: 'Made for the way you move',
				products: [...products, ...products]
			}}
		/>
	</div></Story
>
<Story name="Empty"
	><div class="p-6">
		<ProductRail rail={{ id: 'featured', title: 'Made for the way you move', products: [] }} />
	</div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4">
		<ProductRail
			rail={{
				id: 'featured',
				title: 'Made for the way you move',
				products: [...products, ...products]
			}}
		/>
	</div></Story
>
