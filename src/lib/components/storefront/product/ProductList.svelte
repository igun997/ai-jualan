<script lang="ts">
	import { cn } from '$lib/utils';
	import { m } from '$lib/paraglide/messages';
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
		mobileColumns?: 1 | 2;
		showCount?: boolean;
	}
	let {
		products,
		filters,
		productHref,
		onAddToCart,
		onSelect,
		columns = 4,
		mobileColumns = 1,
		showCount = true
	}: Props = $props();
	let visibleProducts = $derived(filterProducts(products, filters));
	let gridClass = $derived(
		columns === 2
			? mobileColumns === 2
				? 'grid-cols-2'
				: 'grid-cols-1 sm:grid-cols-2'
			: columns === 3
				? mobileColumns === 2
					? 'grid-cols-2 lg:grid-cols-3'
					: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
				: mobileColumns === 2
					? 'grid-cols-2 lg:grid-cols-4'
					: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
	);
</script>

<section aria-label={m.product_list_label()} class="grid gap-6">
	{#if showCount}<p class="text-sm text-muted-foreground">
			{m.product_count({ count: visibleProducts.length })}
		</p>{/if}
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
			{m.product_no_matches()}
		</p>{/if}
</section>
