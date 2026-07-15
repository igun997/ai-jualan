<script lang="ts">
	import { ShoppingCart01Icon, StarIcon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Badge } from '$lib/components/ui/badge';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import { formatMoney, getDiscountPercent, type Product } from '../domain';

	interface Props {
		product: Product;
		productHref?: (product: Product) => string;
		onAddToCart?: (product: Product) => void;
		onSelect?: (product: Product) => void;
	}

	let { product, productHref = () => '#', onAddToCart, onSelect }: Props = $props();
	let discount = $derived(
		product.compareAtPrice ? getDiscountPercent(product.compareAtPrice, product.price) : 0
	);
	let primaryImage = $derived(product.images[0] ?? '');
	let secondaryImage = $derived(product.images[1]);
</script>

<Card.Root class="group" data-product-id={product.id}>
	<a
		href={productHref(product)}
		onclick={() => onSelect?.(product)}
		class="relative block aspect-[4/5] overflow-hidden rounded-xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
	>
		<img
			src={primaryImage}
			alt={product.title}
			class="size-full object-cover transition-opacity duration-300 motion-reduce:transition-none {secondaryImage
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
		{#if product.stock === 0}<Badge class="absolute right-3 top-3">Sold out</Badge>{/if}
	</a>
	<Card.Content class="grid gap-2">
		<div class="flex items-center justify-between gap-2 text-xs text-muted-foreground">
			<span>{product.categoryLabel}</span><span
				>{product.salesCount.toLocaleString('id-ID')} sold</span
			>
		</div>
		<a
			href={productHref(product)}
			onclick={() => onSelect?.(product)}
			class="line-clamp-1 font-medium hover:underline">{product.title}</a
		>
		<div class="flex items-center gap-1 text-sm">
			<HugeiconsIcon
				icon={StarIcon}
				aria-hidden="true"
				class="size-4 fill-current text-amber-500"
			/><span>{product.rating.toFixed(1)}</span><span class="text-muted-foreground"
				>({product.reviewCount})</span
			>
		</div>
		<div class="flex flex-wrap items-baseline gap-x-2">
			<span class="font-semibold">{formatMoney(product.price)}</span
			>{#if product.compareAtPrice}<span class="text-sm text-muted-foreground line-through"
					>{formatMoney(product.compareAtPrice)}</span
				>{/if}
		</div>
		{#if product.variants.length}<div class="flex flex-wrap gap-1">
				{#each product.variants as variant (variant.id)}<Badge
						variant="outline"
						class={variant.available ? '' : 'opacity-40 line-through'}>{variant.label}</Badge
					>{/each}
			</div>{/if}
		<Button
			class="mt-1 w-full"
			disabled={product.stock === 0}
			onclick={() => onAddToCart?.(product)}
			><HugeiconsIcon
				data-icon="inline-start"
				icon={ShoppingCart01Icon}
				aria-hidden="true"
			/>{product.stock === 0 ? 'Sold out' : 'Add to cart'}</Button
		>
	</Card.Content>
</Card.Root>
