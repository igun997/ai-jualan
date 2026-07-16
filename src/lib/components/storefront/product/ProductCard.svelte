<script lang="ts">
	import { ShoppingCart01Icon, StarIcon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Badge } from '$lib/components/ui/badge';
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';
	import * as Card from '$lib/components/ui/card';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { localizeInternalHref } from '$lib/i18n/links';
	import { formatMoney, getDiscountPercent, type Product } from '../domain';

	interface Props {
		product: Product;
		productHref?: (product: Product) => string;
		onAddToCart?: (product: Product) => void;
		onSelect?: (product: Product) => void;
		fill?: boolean;
	}

	let { product, productHref = () => '#', onAddToCart, onSelect, fill = false }: Props = $props();
	let discount = $derived(
		product.compareAtPrice ? getDiscountPercent(product.compareAtPrice, product.price) : 0
	);
	let primaryImage = $derived(product.images[0] ?? '');
	let secondaryImage = $derived(product.images[1]);
	let locale = $derived(getLocale());
	let priceLocale = $derived(locale === 'id' ? 'id-ID' : 'en-US');
</script>

<Card.Root
	class={cn('group w-full max-w-sm [--card-spacing:--spacing(0)]', fill && 'h-full')}
	data-product-id={product.id}
>
	<a
		href={localizeInternalHref(productHref(product), locale)}
		onclick={() => onSelect?.(product)}
		class="relative block aspect-[4/5] overflow-hidden rounded-t-2xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
	>
		<img
			src={primaryImage}
			alt={product.title}
			class="absolute inset-0 block size-full object-cover object-center transition-opacity duration-300 motion-reduce:transition-none {secondaryImage
				? 'group-hover:opacity-0'
				: ''}"
		/>
		{#if secondaryImage}
			<img
				src={secondaryImage}
				alt=""
				class="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
			/>
		{/if}
		{#if discount}<Badge class="absolute left-3 top-3" variant="secondary">-{discount}%</Badge>{/if}
		{#if product.stock === 0}<Badge class="absolute right-3 top-3">{m.product_sold_out()}</Badge
			>{/if}
	</a>
	<Card.Content
		class={cn('flex flex-col gap-2 px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5', fill && 'h-full')}
	>
		<div class="flex items-center justify-between gap-2 text-xs text-muted-foreground">
			<span class="truncate uppercase tracking-[0.12em]">{product.categoryLabel}</span>
			<span class="shrink-0" class:invisible={product.salesCount === 0}
				>{m.product_sales_count({ count: product.salesCount.toLocaleString(priceLocale) })}</span
			>
		</div>
		<a
			href={localizeInternalHref(productHref(product), locale)}
			onclick={() => onSelect?.(product)}
			class="line-clamp-2 text-sm font-semibold leading-5 hover:underline sm:text-base"
			>{product.title}</a
		>
		<div class="grid gap-0.5">
			<span class="text-sm font-semibold sm:text-base"
				>{formatMoney(product.price, priceLocale)}</span
			>
			<span
				class="text-xs text-muted-foreground line-through"
				class:invisible={!product.compareAtPrice}
				>{product.compareAtPrice
					? formatMoney(product.compareAtPrice, priceLocale)
					: m.product_no_compare_price()}</span
			>
		</div>
		<div class="flex items-center justify-between gap-2 text-xs text-muted-foreground">
			<span class="inline-flex items-center gap-1"
				><HugeiconsIcon
					icon={StarIcon}
					aria-hidden="true"
					class="size-3 fill-current text-amber-500"
				/>{product.rating.toFixed(1)} <span>({product.reviewCount})</span></span
			>
			{#if product.variants.length}<span class="truncate"
					>{product.variants
						.filter((variant) => variant.available)
						.map((variant) => variant.label)
						.join(' · ')}</span
				>{/if}
		</div>
		<Button
			class={cn('w-full', fill ? 'mt-auto' : 'mt-1')}
			size="sm"
			disabled={product.stock === 0}
			onclick={() => onAddToCart?.(product)}
			><HugeiconsIcon
				data-icon="inline-start"
				icon={ShoppingCart01Icon}
				aria-hidden="true"
			/>{product.stock === 0 ? m.product_sold_out() : m.product_add_to_cart()}</Button
		>
	</Card.Content>
</Card.Root>
