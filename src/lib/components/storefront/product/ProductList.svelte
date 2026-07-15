<script lang="ts">
	import ProductCard from './ProductCard.svelte';
	import { filterProducts, type ProductFilterState } from './filter';
	import type { Product } from '../domain';

	interface Props {
		products: Product[];
		filters: ProductFilterState;
		productHref?: (product: Product) => string;
		onAddToCart?: (product: Product) => void;
		onSelect?: (product: Product) => void;
	}
	let { products, filters, productHref, onAddToCart, onSelect }: Props = $props();
	let visibleProducts = $derived(filterProducts(products, filters));
</script>

<section aria-label="Products" class="grid gap-6">
	<p class="text-sm text-muted-foreground">{visibleProducts.length} products</p>
	{#if visibleProducts.length}<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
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
