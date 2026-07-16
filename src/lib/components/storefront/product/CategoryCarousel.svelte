<script lang="ts">
	import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import { m } from '$lib/paraglide/messages';
	import type { Product } from '../domain';
	import ProductCard from './ProductCard.svelte';

	interface Props {
		title: string;
		products?: Product[];
		productHref?: (product: Product) => string;
		onAddToCart?: (product: Product) => void;
		onSelect?: (product: Product) => void;
	}
	let { title, products = [], productHref, onAddToCart, onSelect }: Props = $props();
	let viewport = $state<HTMLDivElement>();
	function scroll(direction: 1 | -1) {
		viewport?.scrollBy({ left: direction * viewport.clientWidth * 0.85, behavior: 'smooth' });
	}
</script>

<section class="grid gap-5" aria-label={title}>
	<div class="flex items-end justify-between gap-4">
		<div>
			<p class="text-xs uppercase tracking-[0.14em] text-muted-foreground">
				{m.curated_collection()}
			</p>
			<h2 class="font-heading text-2xl">{title}</h2>
		</div>
		<div class="flex gap-2">
			<Button
				aria-label={m.previous_products()}
				size="icon-sm"
				variant="outline"
				onclick={() => scroll(-1)}
				><HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" /></Button
			><Button
				aria-label={m.next_products()}
				size="icon-sm"
				variant="outline"
				onclick={() => scroll(1)}
				><HugeiconsIcon icon={ArrowRight01Icon} aria-hidden="true" /></Button
			>
		</div>
	</div>
	{#if products.length}<div
			bind:this={viewport}
			class="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0"
		>
			{#each products as product, index (`${product.id}-${index}`)}<div
					class="w-64 shrink-0 snap-start"
				>
					<ProductCard {product} {productHref} {onAddToCart} {onSelect} />
				</div>{/each}
		</div>{:else}<p
			class="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground"
		>
			{m.product_collection_empty()}
		</p>{/if}
</section>
