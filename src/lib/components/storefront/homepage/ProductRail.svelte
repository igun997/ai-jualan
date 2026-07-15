<script lang="ts">
	import CategoryCarousel from '$lib/components/storefront/product/CategoryCarousel.svelte';
	import type { Product } from '$lib/components/storefront/domain';
	import type { ProductRailData } from './types';

	interface Props {
		rail: ProductRailData;
		productHref?: (product: Product) => string;
		onAddToCart?: (product: Product) => void;
		onSelect?: (product: Product) => void;
	}

	let { rail, productHref, onAddToCart, onSelect }: Props = $props();
</script>

<CategoryCarousel
	title={rail.title}
	products={rail.products}
	{productHref}
	{onAddToCart}
	{onSelect}
/>
