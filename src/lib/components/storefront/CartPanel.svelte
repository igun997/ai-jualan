<script lang="ts">
	import { useStore } from '@tanstack/svelte-store';
	import { cartActions, cartStore, type CartItem } from '$lib/stores/cart';
	import { Button } from '$lib/components/ui/button';
	interface Props {
		checkoutLabel?: string;
		onCheckout?: () => void;
		onRemove?: (item: CartItem) => void;
	}
	let { checkoutLabel = 'Checkout', onCheckout, onRemove }: Props = $props();
	const cart = useStore(cartStore);
	let total = $derived(
		cart.current.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
	);
</script>

<div class="grid gap-4 p-4">
	{#if cart.current.items.length}
		{#each cart.current.items as item (item.id)}<div class="flex items-center gap-3">
				<img src={item.image} alt={item.name} class="size-14 rounded-lg object-cover" />
				<div class="min-w-0 flex-1">
					<p class="truncate text-sm font-medium">{item.name}</p>
					<p class="text-sm text-muted-foreground">${item.price.toFixed(2)} × {item.quantity}</p>
				</div>
				<Button
					size="sm"
					variant="ghost"
					onclick={() => {
						cartActions.remove(item.id);
						onRemove?.(item);
					}}>Remove</Button
				>
			</div>{/each}
		<div class="flex items-center justify-between border-t pt-4 text-sm font-semibold">
			<span>Subtotal</span><span>${total.toFixed(2)}</span>
		</div>
		<Button onclick={() => onCheckout?.()}>{checkoutLabel}</Button>
	{:else}<p class="py-8 text-center text-sm text-muted-foreground">Your cart is empty.</p>{/if}
</div>
