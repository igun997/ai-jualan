<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Sheet from '$lib/components/ui/sheet';
	import { m } from '$lib/paraglide/messages';
	import ProductFilters from './ProductFilters.svelte';
	import type { ProductFilterState } from './filter';

	interface Option {
		id: string;
		label: string;
	}
	interface Props {
		open?: boolean;
		categories: Option[];
		variants: Option[];
		filters: ProductFilterState;
		maxPrice: number;
		onFiltersApply?: (filters: ProductFilterState) => void;
	}

	let {
		open = $bindable(false),
		categories,
		variants,
		filters = $bindable(),
		maxPrice,
		onFiltersApply
	}: Props = $props();
	let draft = $state<ProductFilterState>({ ...filters });
	let hasDraftFilters = $derived(
		Boolean(
			draft.categoryId ||
			draft.variantId ||
			draft.minRating > 0 ||
			draft.minPrice > 0 ||
			draft.maxPrice < maxPrice
		)
	);

	function clear() {
		draft = { minPrice: 0, maxPrice, minRating: 0, categoryId: undefined, variantId: undefined };
	}

	function apply() {
		filters = { ...draft };
		onFiltersApply?.(filters);
		open = false;
	}
</script>

<Sheet.Root bind:open>
	<Sheet.Content side="right" class="w-full sm:max-w-md">
		<Sheet.Header>
			<Sheet.Title>{m.catalog_filter_button()}</Sheet.Title>
			<Sheet.Description>{m.catalog_filter_sheet_description()}</Sheet.Description>
		</Sheet.Header>
		<div class="overflow-y-auto px-6 pb-6">
			<ProductFilters {categories} {variants} bind:filters={draft} {maxPrice} />
		</div>
		<Sheet.Footer class="border-t sm:flex-row">
			<Button variant="outline" class="w-full sm:w-auto" disabled={!hasDraftFilters} onclick={clear}
				>{m.catalog_clear_filters()}</Button
			>
			<Button class="w-full sm:w-auto" onclick={apply}>{m.catalog_apply_filters()}</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
