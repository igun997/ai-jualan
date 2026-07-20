<script lang="ts">
	import * as Accordion from '$lib/components/ui/accordion';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import { Input } from '$lib/components/ui/input';
	import * as InputGroup from '$lib/components/ui/input-group';
	import * as Select from '$lib/components/ui/select';
	import { Slider } from '$lib/components/ui/slider';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { cn } from '$lib/utils';
	import { formatMoney } from '../domain';
	import { clampPriceRange, priceRangeStep, type ProductFilterState } from './filter';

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
		presentation?: 'sidebar' | 'quick';
		class?: string;
	}
	let {
		categories,
		variants,
		filters = $bindable(),
		maxPrice,
		onFiltersChange,
		presentation = 'sidebar',
		class: className
	}: Props = $props();
	type FilterMode = 'checkbox' | 'select' | 'range' | 'custom';
	const filterModes: Record<'category' | 'variant' | 'rating' | 'price', FilterMode> = {
		category: 'checkbox',
		variant: 'select',
		rating: 'select',
		price: 'range'
	};

	let openFilters = $state(['category', 'variant', 'rating', 'price']);
	let priceRange = $derived([filters.minPrice, filters.maxPrice]);
	let locale = $derived(getLocale());
	let priceLocale = $derived(locale === 'id' ? 'id-ID' : 'en-US');

	function update(patch: Partial<ProductFilterState>) {
		filters = { ...filters, ...patch };
		onFiltersChange?.(filters);
	}

	function updatePriceRange(patch: Partial<Pick<ProductFilterState, 'minPrice' | 'maxPrice'>>) {
		update(clampPriceRange({ ...filters, ...patch }, maxPrice));
	}

	function updateCategories(categoryId: string, checked: boolean) {
		const categoryIds = checked
			? filters.categoryIds.includes(categoryId)
				? filters.categoryIds
				: [...filters.categoryIds, categoryId]
			: filters.categoryIds.filter((id) => id !== categoryId);
		update({ categoryIds });
	}
</script>

{#if presentation === 'sidebar'}
	<Accordion.Root
		type="multiple"
		bind:value={openFilters}
		class={cn('rounded-none border-0', className)}
		aria-label={m.product_filters_label()}
	>
		<Accordion.Item
			data-catalog-filter-group
			data-filter-mode={filterModes.category}
			value="category"
		>
			<Accordion.Trigger>{m.filter_category()}</Accordion.Trigger>
			<Accordion.Content>
				<div class="grid gap-3">
					{#each categories as category (category.id)}
						<label class="flex min-h-8 items-center gap-2 text-sm text-foreground">
							<Checkbox
								checked={filters.categoryIds.includes(category.id)}
								onCheckedChange={(checked) => updateCategories(category.id, checked)}
							/>
							<span>{category.label}</span>
						</label>
					{/each}
				</div>
			</Accordion.Content>
		</Accordion.Item>

		<Accordion.Item
			data-catalog-filter-group
			data-filter-mode={filterModes.variant}
			value="variant"
		>
			<Accordion.Trigger>{m.filter_variant()}</Accordion.Trigger>
			<Accordion.Content>
				<label class="grid gap-2 text-sm font-medium"
					><span class="sr-only">{m.filter_variant()}</span>
					<Select.Root
						type="single"
						value={filters.variantId}
						onValueChange={(value) => update({ variantId: value || undefined })}
					>
						<Select.Trigger class="w-full"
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
			</Accordion.Content>
		</Accordion.Item>

		<Accordion.Item data-catalog-filter-group data-filter-mode={filterModes.rating} value="rating">
			<Accordion.Trigger>{m.filter_minimum_rating()}</Accordion.Trigger>
			<Accordion.Content>
				<label class="grid gap-2 text-sm font-medium"
					><span class="sr-only">{m.filter_minimum_rating()}</span>
					<Select.Root
						type="single"
						value={filters.minRating ? String(filters.minRating) : undefined}
						onValueChange={(value) => update({ minRating: Number(value || 0) })}
					>
						<Select.Trigger class="w-full"
							>{filters.minRating
								? m.filter_stars_or_more({ value: filters.minRating })
								: m.filter_any_rating()}</Select.Trigger
						>
						<Select.Content
							><Select.Group
								><Select.Item value="">{m.filter_any_rating()}</Select.Item><Select.Item value="4"
									>{m.filter_stars_or_more({ value: 4 })}</Select.Item
								><Select.Item value="4.5">{m.filter_stars_or_more({ value: 4.5 })}</Select.Item>
							</Select.Group></Select.Content
						>
					</Select.Root>
				</label>
			</Accordion.Content>
		</Accordion.Item>

		<Accordion.Item data-catalog-filter-group data-filter-mode={filterModes.price} value="price">
			<Accordion.Trigger>{m.filter_price_range()}</Accordion.Trigger>
			<Accordion.Content>
				<div class="grid gap-3">
					<div class="grid grid-cols-2 gap-2">
						<label class="grid gap-1 text-xs font-medium text-muted-foreground"
							>{m.filter_minimum_price()}
							<Input
								type="number"
								min={0}
								max={filters.maxPrice}
								step={priceRangeStep(maxPrice)}
								value={filters.minPrice}
								onchange={(event) =>
									updatePriceRange({ minPrice: Number(event.currentTarget.value) })}
							/>
						</label>
						<label class="grid gap-1 text-xs font-medium text-muted-foreground"
							>{m.filter_maximum_price()}
							<Input
								type="number"
								min={filters.minPrice}
								max={maxPrice}
								step={priceRangeStep(maxPrice)}
								value={filters.maxPrice}
								onchange={(event) =>
									updatePriceRange({ maxPrice: Number(event.currentTarget.value) })}
							/>
						</label>
					</div>
					<Slider
						type="multiple"
						value={priceRange}
						min={0}
						max={maxPrice}
						step={priceRangeStep(maxPrice)}
						onValueChange={(value) =>
							updatePriceRange({ minPrice: value[0] ?? 0, maxPrice: value[1] ?? maxPrice })}
					/>
					<span class="flex justify-between gap-3 text-xs tabular-nums text-muted-foreground">
						<span>{formatMoney({ amount: filters.minPrice, currency: 'IDR' }, priceLocale)}</span>
						<span>{formatMoney({ amount: filters.maxPrice, currency: 'IDR' }, priceLocale)}</span>
					</span>
				</div>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
{:else}
	<div
		data-catalog-quick-filters
		class={cn('flex flex-wrap items-center gap-2', className)}
		aria-label={m.product_filters_label()}
	>
		<label>
			<span class="sr-only">{m.filter_minimum_rating()}</span>
			<Select.Root
				type="single"
				value={filters.minRating ? String(filters.minRating) : undefined}
				onValueChange={(value) => update({ minRating: Number(value || 0) })}
			>
				<Select.Trigger
					>{filters.minRating
						? m.filter_stars_or_more({ value: filters.minRating })
						: m.filter_any_rating()}</Select.Trigger
				>
				<Select.Content
					><Select.Group
						><Select.Item value="">{m.filter_any_rating()}</Select.Item><Select.Item value="4"
							>{m.filter_stars_or_more({ value: 4 })}</Select.Item
						><Select.Item value="4.5">{m.filter_stars_or_more({ value: 4.5 })}</Select.Item>
					</Select.Group></Select.Content
				>
			</Select.Root>
		</label>
		<label>
			<span class="sr-only">{m.filter_variant()}</span>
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
		<label>
			<span class="sr-only">{m.filter_minimum_price()}</span>
			<InputGroup.Root class="w-36">
				<InputGroup.Addon>Rp</InputGroup.Addon>
				<InputGroup.Input
					type="number"
					min={0}
					max={filters.maxPrice}
					step={priceRangeStep(maxPrice)}
					value={filters.minPrice}
					onchange={(event) => updatePriceRange({ minPrice: Number(event.currentTarget.value) })}
				/>
			</InputGroup.Root>
		</label>
		<span class="text-muted-foreground" aria-hidden="true">–</span>
		<label>
			<span class="sr-only">{m.filter_maximum_price()}</span>
			<InputGroup.Root class="w-36">
				<InputGroup.Addon>Rp</InputGroup.Addon>
				<InputGroup.Input
					type="number"
					min={filters.minPrice}
					max={maxPrice}
					step={priceRangeStep(maxPrice)}
					value={filters.maxPrice}
					onchange={(event) => updatePriceRange({ maxPrice: Number(event.currentTarget.value) })}
				/>
			</InputGroup.Root>
		</label>
	</div>
{/if}
