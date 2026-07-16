<script lang="ts">
	import { useStore } from '@tanstack/svelte-store';
	import * as Card from '$lib/components/ui/card';
	import { formatMoney } from '../domain';
	import { checkoutStore } from '$lib/stores/checkout';
	import { m } from '$lib/paraglide/messages';
	const checkout = useStore(checkoutStore);
</script>

<Card.Root size="sm"
	><Card.Header><Card.Title>{m.checkout_summary_title()}</Card.Title></Card.Header><Card.Content
		class="grid gap-3 text-sm"
		><div class="flex justify-between">
			<span class="text-muted-foreground">{m.cart_subtotal()}</span><span
				>{formatMoney(checkout.current.subtotal)}</span
			>
		</div>
		<div class="flex justify-between">
			<span class="text-muted-foreground">{m.checkout_delivery()}</span><span
				>{checkout.current.shipping
					? formatMoney(checkout.current.shipping.price)
					: m.checkout_select_delivery()}</span
			>
		</div>
		{#if checkout.current.couponAmount.amount}<div class="flex justify-between">
				<span class="text-muted-foreground">{m.checkout_discount()}</span><span
					>-{formatMoney(checkout.current.couponAmount)}</span
				>
			</div>{/if}
		<div class="flex justify-between border-t pt-3 text-base font-semibold">
			<span>{m.checkout_total()}</span><span>{formatMoney(checkout.current.total)}</span>
		</div></Card.Content
	></Card.Root
>
