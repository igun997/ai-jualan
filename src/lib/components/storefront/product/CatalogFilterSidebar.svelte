<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { m } from '$lib/paraglide/messages';
	import ProductFilters from './ProductFilters.svelte';
	import type { ProductFilterState } from './filter';

	interface Option {
		id: string;
		label: string;
	}
	interface Props {
		categories: Option[];
		variants: Option[];
		filters: ProductFilterState;
		maxPrice: number;
		onFiltersChange?: (filters: ProductFilterState) => void;
		onClear?: () => void;
	}
	let {
		categories,
		variants,
		filters = $bindable(),
		maxPrice,
		onFiltersChange,
		onClear
	}: Props = $props();
</script>

<aside class="hidden lg:block" aria-label={m.product_filters_label()}>
	<div class="sticky top-6 grid gap-5 rounded-2xl border bg-card p-5">
		<div class="flex items-center justify-between gap-3">
			<h2 class="font-serif text-lg font-medium">{m.catalog_filter_button()}</h2>
			<Button variant="ghost" size="sm" onclick={onClear}>{m.catalog_clear_filters()}</Button>
		</div>
		<ProductFilters {categories} {variants} bind:filters {maxPrice} {onFiltersChange} />
	</div>
</aside>
