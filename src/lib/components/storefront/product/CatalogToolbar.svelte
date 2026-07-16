<script lang="ts">
	import { FilterIcon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Select from '$lib/components/ui/select';
	import { m } from '$lib/paraglide/messages';
	import type { CatalogSort } from './catalog';

	interface Props {
		title: string;
		resultCount: number;
		sort: CatalogSort;
		showFilters?: boolean;
		filterMode?: 'sheet' | 'sidebar';
		appliedFilterCount?: number;
		onSortChange?: (sort: CatalogSort) => void;
		onFiltersOpen?: () => void;
	}

	let {
		title,
		resultCount,
		sort = 'featured',
		showFilters = false,
		filterMode = 'sidebar',
		appliedFilterCount = 0,
		onSortChange,
		onFiltersOpen
	}: Props = $props();
	let sortLabel = $derived(
		{
			featured: m.catalog_sort_featured(),
			'price-asc': m.catalog_sort_price_asc(),
			'price-desc': m.catalog_sort_price_desc(),
			'rating-desc': m.catalog_sort_rating()
		}[sort]
	);
</script>

<section class="flex flex-wrap items-end justify-between gap-4" aria-label={title}>
	<div class="grid gap-1">
		<h1 class="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
		<p class="text-sm text-muted-foreground">{m.product_count({ count: resultCount })}</p>
	</div>
	<div class="flex items-end gap-2">
		<label class="grid gap-1 text-sm font-medium">
			{m.catalog_sort()}
			<Select.Root
				type="single"
				value={sort}
				onValueChange={(value) => onSortChange?.(value as CatalogSort)}
			>
				<Select.Trigger class="min-w-44">{sortLabel}</Select.Trigger>
				<Select.Content>
					<Select.Group>
						<Select.Item value="featured">{m.catalog_sort_featured()}</Select.Item>
						<Select.Item value="price-asc">{m.catalog_sort_price_asc()}</Select.Item>
						<Select.Item value="price-desc">{m.catalog_sort_price_desc()}</Select.Item>
						<Select.Item value="rating-desc">{m.catalog_sort_rating()}</Select.Item>
					</Select.Group>
				</Select.Content>
			</Select.Root>
		</label>
		{#if showFilters}
			<Button
				variant="outline"
				class={filterMode === 'sidebar' ? 'lg:hidden' : undefined}
				onclick={onFiltersOpen}
			>
				<HugeiconsIcon icon={FilterIcon} data-icon="inline-start" aria-hidden="true" />
				{m.catalog_filter_button()}
				{#if appliedFilterCount}<span class="sr-only"
						>{m.catalog_applied_filter_count({ count: appliedFilterCount })}</span
					>{/if}
			</Button>
		{/if}
	</div>
</section>
