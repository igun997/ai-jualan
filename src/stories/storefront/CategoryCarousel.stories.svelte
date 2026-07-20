<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CategoryCarousel from '$lib/components/storefront/product/CategoryCarousel.svelte';
	import { products } from '$lib/components/storefront/fixtures';

	const processorProducts = products.filter((product) => product.categoryId === 'processor');
	const title = 'Processors for your next build';

	const { Story } = defineMeta({
		title: 'Storefront/Category carousel',
		component: CategoryCarousel,
		tags: ['autodocs'],
		args: {
			title,
			products: processorProducts,
			onAddToCart: () => {},
			onSelect: () => {}
		},
		argTypes: {
			title: { control: 'text' },
			onAddToCart: { action: 'add to cart' },
			onSelect: { action: 'select product' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated">
	<div class="p-6"><CategoryCarousel {title} products={processorProducts} /></div>
</Story>
<Story name="Empty">
	<div class="p-6"><CategoryCarousel {title} products={[]} /></div>
</Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}>
	<div class="p-4"><CategoryCarousel {title} products={processorProducts} /></div>
</Story>
