<script lang="ts">
	import * as Select from '$lib/components/ui/select';
	import { Slider } from '$lib/components/ui/slider';
	import { m } from '$lib/paraglide/messages';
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
	}
	let {
		categories = [],
		variants = [],
		filters = $bindable(),
		maxPrice,
		onFiltersChange
	}: Props = $props();
	let priceRange = $derived([filters.minPrice, filters.maxPrice]);
	function update(patch: Partial<ProductFilterState>) {
		filters = { ...filters, ...patch };
		onFiltersChange?.(filters);
	}
</script>

<div class="flex flex-wrap items-end gap-3" aria-label={m.product_filters_label()}>
	<label class="grid gap-1 text-sm font-medium"
		>{m.filter_category()}
		<Select.Root
			type="single"
			value={filters.categoryId}
			onValueChange={(value) => update({ categoryId: value || undefined })}
		>
			<Select.Trigger
				>{categories.find((item) => item.id === filters.categoryId)?.label ??
					m.filter_all_categories()}</Select.Trigger
			>
			<Select.Content
				><Select.Group
					><Select.Item value="">{m.filter_all_categories()}</Select.Item
					>{#each categories as category (category.id)}<Select.Item value={category.id}
							>{category.label}</Select.Item
						>{/each}</Select.Group
				></Select.Content
			>
		</Select.Root>
	</label>
	<label class="grid gap-1 text-sm font-medium"
		>{m.filter_variant()}
		<Select.Root
			type="single"
			value={filters.variantId}
			onValueChange={(value) => update({ variantId: value || undefined })}
		>
			<Select.Trigger
				>{variants.find((item) => item.id === filters.variantId)?.label ??
					m.filter_all_variants()}</Select.Trigger
			>
			<Select.Content
				><Select.Group
					><Select.Item value="">{m.filter_all_variants()}</Select.Item
					>{#each variants as variant (variant.id)}<Select.Item value={variant.id}
							>{variant.label}</Select.Item
						>{/each}</Select.Group
				></Select.Content
			>
		</Select.Root>
	</label>
	<label class="grid gap-1 text-sm font-medium"
		>{m.filter_minimum_rating()}
		<Select.Root
			type="single"
			value={String(filters.minRating)}
			onValueChange={(value) => update({ minRating: Number(value) })}
		>
			<Select.Trigger
				>{filters.minRating
					? m.filter_stars_or_more({ value: filters.minRating })
					: m.filter_any_rating()}</Select.Trigger
			>
			<Select.Content
				><Select.Group
					><Select.Item value="0">{m.filter_any_rating()}</Select.Item><Select.Item value="4"
						>{m.filter_stars_or_more({ value: 4 })}</Select.Item
					><Select.Item value="4.5">{m.filter_stars_or_more({ value: 4.5 })}</Select.Item
					></Select.Group
				></Select.Content
			>
		</Select.Root>
	</label>
	<label class="grid min-w-48 gap-2 text-sm font-medium"
		>{m.filter_price_range()}
		<Slider
			type="multiple"
			value={priceRange}
			min={0}
			max={maxPrice}
			step={100000}
			onValueChange={(value) => update({ minPrice: value[0] ?? 0, maxPrice: value[1] ?? maxPrice })}
		/>
	</label>
</div>
