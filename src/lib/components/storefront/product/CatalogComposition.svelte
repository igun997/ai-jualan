<script lang="ts">
	import { m } from '$lib/paraglide/messages';
	import type { Product } from '../domain';
	import * as Pagination from '$lib/components/ui/pagination';
	import CatalogFilterSheet from './CatalogFilterSheet.svelte';
	import CatalogFilterSidebar from './CatalogFilterSidebar.svelte';
	import CatalogToolbar from './CatalogToolbar.svelte';
	import { deriveCatalog, type CatalogSort } from './catalog';
	import { type ProductFilterState } from './filter';
	import ProductGridState from './ProductGridState.svelte';
	import ProductList from './ProductList.svelte';

	interface Props {
		products: Product[];
		gridState?: 'ready' | 'loading' | 'error';
		pageSize?: number;
		filterMode?: 'sheet' | 'sidebar';
		showSidebarWhenFiltered?: boolean;
		onRetry?: () => void;
	}

	let {
		products,
		gridState = 'ready',
		pageSize = 12,
		filterMode = 'sheet',
		showSidebarWhenFiltered = false,
		onRetry
	}: Props = $props();
	let filters = $state<ProductFilterState>({ minPrice: 0, maxPrice: 50000000, minRating: 0 });
	let sort = $state<CatalogSort>('featured');
	let page = $state(1);
	let filtersOpen = $state(false);
	let categories = $derived(
		Array.from(
			new Map(products.map((product) => [product.categoryId, product.categoryLabel])).entries()
		).map(([id, label]) => ({ id, label }))
	);
	let variants = $derived(
		Array.from(
			new Map(
				products.flatMap((product) =>
					product.variants.map((variant) => [variant.id, variant.label])
				)
			).entries()
		).map(([id, label]) => ({ id, label }))
	);
	let result = $derived(deriveCatalog(products, { filters, sort, page, pageSize }));
	let appliedFilterCount = $derived(
		[
			filters.categoryId,
			filters.variantId,
			filters.minRating > 0,
			filters.minPrice > 0,
			filters.maxPrice < 50000000
		].filter(Boolean).length
	);
	let sidebarVisible = $derived(
		filterMode === 'sidebar' || (showSidebarWhenFiltered && appliedFilterCount > 0)
	);

	function updateFilters(next: ProductFilterState) {
		filters = next;
		page = 1;
	}
	function clearFilters() {
		updateFilters({ minPrice: 0, maxPrice: 50000000, minRating: 0 });
	}
	function updateSort(next: CatalogSort) {
		sort = next;
		page = 1;
	}
</script>

<section
	class="mx-auto grid w-full max-w-screen-2xl gap-8 px-4 py-6 sm:px-6 lg:px-8"
	aria-label={m.catalog_title()}
>
	<CatalogToolbar
		title={m.catalog_title()}
		resultCount={result.totalItems}
		{sort}
		showFilters
		{filterMode}
		{appliedFilterCount}
		onSortChange={updateSort}
		onFiltersOpen={() => (filtersOpen = true)}
	/>
	<div class={sidebarVisible ? 'grid items-start gap-8 lg:grid-cols-4' : 'grid items-start gap-8'}>
		{#if sidebarVisible}
			<CatalogFilterSidebar
				{categories}
				{variants}
				bind:filters
				maxPrice={50000000}
				hasActiveFilters={appliedFilterCount > 0}
				onFiltersChange={updateFilters}
				onClear={clearFilters}
			/>
		{/if}
		<div class={sidebarVisible ? 'grid gap-6 lg:col-span-3' : 'grid gap-6'}>
			{#if gridState === 'ready'}
				{#if result.totalItems}
					<ProductList products={result.items} {filters} columns={3} />
					<Pagination.Root count={result.totalItems} perPage={pageSize} bind:page>
						{#snippet children({ pages, currentPage })}
							<Pagination.Content>
								<Pagination.Item><Pagination.Previous /></Pagination.Item>
								{#each pages as item (item.key)}
									<Pagination.Item>
										{#if item.type === 'ellipsis'}<Pagination.Ellipsis />{:else}<Pagination.Link
												page={item}
												isActive={currentPage === item.value}
											/>{/if}
									</Pagination.Item>
								{/each}
								<Pagination.Item><Pagination.Next /></Pagination.Item>
							</Pagination.Content>
						{/snippet}
					</Pagination.Root>
				{:else}
					<ProductGridState state="empty" onClear={clearFilters} />
				{/if}
			{:else}
				<ProductGridState state={gridState} {onRetry} />
			{/if}
		</div>
	</div>
</section>

<CatalogFilterSheet
	bind:open={filtersOpen}
	{categories}
	{variants}
	bind:filters
	maxPrice={50000000}
	onFiltersApply={updateFilters}
/>
