<script lang="ts">
	import {
		FilterHorizontalIcon,
		Grid2X2Icon,
		GridViewIcon,
		SortByDown01Icon
	} from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import * as Select from '$lib/components/ui/select';
	import * as Sheet from '$lib/components/ui/sheet';
	import { Spinner } from '$lib/components/ui/spinner';
	import { m } from '$lib/paraglide/messages';
	import type { CatalogResult } from '$lib/server/storefront/catalog-repository';
	import ProductFilters from '$lib/components/storefront/product/ProductFilters.svelte';
	import ProductList from '$lib/components/storefront/product/ProductList.svelte';
	import type { Product } from '../domain';
	import CatalogPagination from './CatalogPagination.svelte';
	import type { CatalogQuery } from './query';

	type CatalogState = 'ready' | 'loading' | 'error';

	interface Props {
		catalog?: CatalogResult;
		query: CatalogQuery;
		title?: string;
		description?: string;
		status?: CatalogState;
		queryHref: (query: CatalogQuery) => string;
		productHref?: (product: Product) => string;
		onQueryChange?: (query: CatalogQuery) => void;
		onAddToCart?: (product: Product) => void;
		onRetry?: () => void;
	}

	let {
		catalog,
		query,
		title = m.catalog_title(),
		description = m.catalog_description(),
		status = 'ready',
		queryHref,
		productHref,
		onQueryChange,
		onAddToCart,
		onRetry
	}: Props = $props();

	let filters = $derived({
		categoryIds: query.categoryIds,
		minPrice: query.minPrice,
		maxPrice: query.maxPrice,
		minRating: query.minRating,
		variantId: query.variantId
	});
	let activeFilterCount = $derived(
		[
			filters.categoryIds.length ? filters.categoryIds.length : undefined,
			filters.variantId,
			filters.minPrice > 0 ? filters.minPrice : undefined,
			catalog && filters.maxPrice < catalog.maxPrice ? filters.maxPrice : undefined,
			filters.minRating > 0 ? filters.minRating : undefined
		].filter(Boolean).length
	);
	let mobileFiltersOpen = $state(false);
	let view = $state<'comfortable' | 'compact'>('comfortable');
	let columns: 3 | 4 = $derived(view === 'comfortable' ? 3 : 4);
	let sortLabel = $derived(
		query.sort === 'price-asc'
			? m.catalog_sort_price_asc()
			: query.sort === 'price-desc'
				? m.catalog_sort_price_desc()
				: query.sort === 'rating'
					? m.catalog_sort_rating()
					: m.catalog_sort_featured()
	);

	function change(next: Partial<CatalogQuery>) {
		onQueryChange?.({ ...query, ...next, page: next.page ?? 1 });
	}

	function clearFilters() {
		filters = {
			categoryIds: [],
			minPrice: 0,
			maxPrice: catalog?.maxPrice ?? Infinity,
			minRating: 0,
			variantId: undefined
		};
		change(filters);
	}
</script>

<section class="grid gap-8" aria-labelledby="catalog-title" aria-busy={status === 'loading'}>
	<header class="grid max-w-2xl gap-2">
		<h1 id="catalog-title" class="font-heading text-3xl sm:text-4xl">{title}</h1>
		<p class="text-muted-foreground">{description}</p>
	</header>

	{#if status === 'loading'}
		<div
			class="grid min-h-64 place-items-center rounded-2xl border bg-muted/30"
			aria-label={m.catalog_loading_title()}
		>
			<Spinner />
		</div>
	{:else if status === 'error'}
		<div
			class="grid min-h-64 place-items-center gap-3 rounded-2xl border border-dashed p-8 text-center"
		>
			<div class="grid gap-1">
				<h2 class="font-semibold">{m.catalog_error_title()}</h2>
				<p class="text-sm text-muted-foreground">{m.catalog_error_description()}</p>
			</div>
			<Button onclick={() => onRetry?.()}>{m.catalog_retry()}</Button>
		</div>
	{:else if catalog}
		<div class="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start lg:gap-10">
			<aside class="hidden lg:sticky lg:top-6 lg:block" aria-label={m.product_filters_label()}>
				<Card.Root data-catalog-filter-rail size="sm" class="gap-5 py-5">
					<Card.Header class="border-b pb-4">
						<div class="grid gap-1">
							<Card.Title data-catalog-filter-heading>{m.catalog_filters_heading()}</Card.Title>
							{#if activeFilterCount}
								<Card.Description
									>{m.catalog_applied_filter_count({ count: activeFilterCount })}</Card.Description
								>
							{/if}
						</div>
						{#if activeFilterCount}
							<Card.Action>
								<Button
									variant="link"
									size="sm"
									class="h-auto shrink-0 px-0 py-0"
									href={queryHref({
										...query,
										page: 1,
										categoryIds: [],
										minPrice: 0,
										maxPrice: Infinity,
										minRating: 0,
										variantId: undefined
									})}
									onclick={clearFilters}>{m.catalog_clear_filters()}</Button
								>
							</Card.Action>
						{/if}
					</Card.Header>
					<Card.Content>
						<ProductFilters
							class="w-full"
							categories={catalog.categories}
							variants={catalog.variants}
							bind:filters
							maxPrice={catalog.maxPrice}
							onFiltersChange={(nextFilters) => change(nextFilters)}
						/>
					</Card.Content>
				</Card.Root>
			</aside>

			<div class="grid min-w-0 gap-4">
				<Sheet.Root bind:open={mobileFiltersOpen}>
					<Sheet.Trigger
						data-catalog-mobile-filter-trigger
						aria-label={m.catalog_filters_heading()}
						class="grid size-10 place-items-center rounded-full border bg-background text-foreground lg:hidden"
						><HugeiconsIcon icon={FilterHorizontalIcon} aria-hidden="true" /></Sheet.Trigger
					>
					<Sheet.Content side="bottom" class="max-h-[85dvh] rounded-t-3xl">
						<Sheet.Header>
							<Sheet.Title>{m.catalog_filters_heading()}</Sheet.Title>
							<Sheet.Description>{m.catalog_filter_hint()}</Sheet.Description>
						</Sheet.Header>
						<div class="min-h-0 overflow-y-auto px-6 pb-6">
							<ProductFilters
								class="w-full"
								categories={catalog.categories}
								variants={catalog.variants}
								bind:filters
								maxPrice={catalog.maxPrice}
								onFiltersChange={(nextFilters) => change(nextFilters)}
							/>
						</div>
					</Sheet.Content>
				</Sheet.Root>
				<Card.Root size="sm" class="hidden py-3 lg:flex">
					<Card.Content>
						<ProductFilters
							presentation="quick"
							categories={catalog.categories}
							variants={catalog.variants}
							bind:filters
							maxPrice={catalog.maxPrice}
							onFiltersChange={(nextFilters) => change(nextFilters)}
						/>
					</Card.Content>
				</Card.Root>
				<Card.Root data-catalog-toolbar size="sm" class="py-3">
					<Card.Content class="flex flex-wrap items-center justify-between gap-4">
						<p data-catalog-results-count class="max-w-md text-sm leading-5 text-muted-foreground">
							{m.catalog_filter_hint()}
						</p>
						<div class="ml-auto flex flex-wrap items-center gap-2">
							<div
								class="hidden items-center gap-1 border-r pr-2 sm:flex"
								aria-label="Product grid density"
							>
								<Button
									data-catalog-view-toggle
									variant={view === 'comfortable' ? 'secondary' : 'ghost'}
									size="icon-sm"
									aria-label={m.catalog_view_comfortable()}
									aria-pressed={view === 'comfortable'}
									onclick={() => (view = 'comfortable')}
									><HugeiconsIcon icon={GridViewIcon} aria-hidden="true" /></Button
								>
								<Button
									data-catalog-view-toggle
									variant={view === 'compact' ? 'secondary' : 'ghost'}
									size="icon-sm"
									aria-label={m.catalog_view_compact()}
									aria-pressed={view === 'compact'}
									onclick={() => (view = 'compact')}
									><HugeiconsIcon icon={Grid2X2Icon} aria-hidden="true" /></Button
								>
							</div>
							<label class="flex items-center gap-2 text-sm font-medium"
								><HugeiconsIcon
									icon={SortByDown01Icon}
									aria-hidden="true"
									class="size-4 text-primary"
								/>
								<span class="sr-only">{m.catalog_sort()}</span>
								<Select.Root
									type="single"
									value={query.sort}
									onValueChange={(value) => change({ sort: value as CatalogQuery['sort'] })}
								>
									<Select.Trigger class="min-w-44">{sortLabel}</Select.Trigger>
									<Select.Content
										><Select.Group
											><Select.Item value="featured">{m.catalog_sort_featured()}</Select.Item
											><Select.Item value="price-asc">{m.catalog_sort_price_asc()}</Select.Item
											><Select.Item value="price-desc">{m.catalog_sort_price_desc()}</Select.Item
											><Select.Item value="rating">{m.catalog_sort_rating()}</Select.Item
											></Select.Group
										></Select.Content
									>
								</Select.Root>
							</label>
						</div>
					</Card.Content>
				</Card.Root>

				{#if catalog.products.length}
					<ProductList
						products={catalog.products}
						{filters}
						{productHref}
						{onAddToCart}
						{columns}
						mobileColumns={2}
						showCount={false}
					/>
				{:else}
					<div
						class="grid min-h-64 place-items-center gap-2 rounded-2xl border border-dashed p-8 text-center"
					>
						<h2 class="font-semibold">{m.catalog_empty_title()}</h2>
						<p class="max-w-md text-sm text-muted-foreground">{m.catalog_empty_description()}</p>
						<Button
							href={queryHref({
								...query,
								page: 1,
								categoryIds: [],
								minPrice: 0,
								maxPrice: Infinity,
								minRating: 0,
								variantId: undefined
							})}
							variant="outline">{m.catalog_clear_filters()}</Button
						>
					</div>
				{/if}
				<CatalogPagination
					page={catalog.pagination.page}
					pageCount={catalog.pagination.pageCount}
					label={m.catalog_page_label()}
					previousLabel={m.catalog_previous_page()}
					nextLabel={m.catalog_next_page()}
					hrefForPage={(page) => queryHref({ ...query, page })}
				/>
			</div>
		</div>
	{/if}
</section>
