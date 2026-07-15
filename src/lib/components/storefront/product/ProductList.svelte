<script lang="ts">
	import { cn } from '$lib/utils';
	import ProductCard from './ProductCard.svelte';
	import { filterProducts, type ProductFilterState } from './filter';
	import type { Product } from '../domain';

	interface Props {
		products: Product[];
		filters: ProductFilterState;
		productHref?: (product: Product) => string;
		onAddToCart?: (product: Product) => void;
		onSelect?: (product: Product) => void;
		columns?: 2 | 3 | 4;
	}
	let { products, filters, productHref, onAddToCart, onSelect, columns = 4 }: Props = $props();
	let visibleProducts = $derived(filterProducts(products, filters));
	let gridClass = $derived(
		columns === 2
			? 'grid-cols-1 sm:grid-cols-2'
			: columns === 3
				? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
				: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
	);
</script>

<section aria-label="Products" class="grid gap-6">
	<p class="text-sm text-muted-foreground">{visibleProducts.length} products</p>
	{#if visibleProducts.length}<div class={cn('grid gap-4', gridClass)}>
			{#each visibleProducts as product (product.id)}<ProductCard
					{product}
					{productHref}
					{onAddToCart}
					{onSelect}
				/>{/each}
		</div>{:else}<p
			class="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground"
		>
			No products match these filters.
		</p>{/if}
</section>
