<script lang="ts">
	import { useStore } from '@tanstack/svelte-store';
	import { cartActions, cartStore } from '$lib/stores/cart';
	import { Button } from '$lib/components/ui/button';
	import { m } from '$lib/paraglide/messages';
	import { formatMoney, type CartLine } from './domain';

	interface Props {
		checkoutHref?: string;
		checkoutLabel?: string;
		onCheckout?: () => void;
		onRemove?: (item: CartLine) => void;
	}

	let {
		checkoutHref = '/checkout',
		checkoutLabel = m.cart_checkout(),
		onCheckout,
		onRemove
	}: Props = $props();
	const cart = useStore(cartStore);
	let total = $derived(cartActions.subtotal());

	function variantLabel(item: CartLine) {
		return item.product.variants.find((variant) => variant.id === item.variantId)?.label;
	}
</script>

<div class="grid gap-4 p-4">
	{#if cart.current.items.length}
		{#each cart.current.items as item (`${item.product.id}:${item.variantId ?? ''}`)}
			<div class="flex items-center gap-3">
				<img
					src={item.product.images[0] ?? ''}
					alt={item.product.title}
					class="size-14 rounded-lg object-cover"
				/>
				<div class="min-w-0 flex-1">
					<p class="truncate text-sm font-medium">{item.product.title}</p>
					<p class="text-sm text-muted-foreground">
						{formatMoney(item.product.price)} × {item.quantity}{#if variantLabel(item)}
							· {variantLabel(item)}{/if}
					</p>
				</div>
				<Button
					size="sm"
					variant="ghost"
					onclick={() => {
						cartActions.remove(item.product.id, item.variantId);
						onRemove?.(item);
					}}>{m.cart_remove()}</Button
				>
			</div>
		{/each}
		<div class="flex items-center justify-between border-t pt-4 text-sm font-semibold">
			<span>{m.cart_subtotal()}</span><span>{formatMoney(total)}</span>
		</div>
		<Button href={checkoutHref} onclick={() => onCheckout?.()}>{checkoutLabel}</Button>
	{:else}<p class="py-8 text-center text-sm text-muted-foreground">{m.cart_empty()}</p>{/if}
</div>
