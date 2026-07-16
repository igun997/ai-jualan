<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { m } from '$lib/paraglide/messages';
	interface Props {
		greeting?: string;
		orderId?: string;
		onContinue?: () => void;
	}
	let { greeting = m.checkout_order_confirmed(), orderId, onContinue }: Props = $props();
</script>

<section class="grid max-w-lg gap-4 text-center">
	<p class="text-sm uppercase tracking-[0.14em] text-muted-foreground">
		{m.checkout_payment_received()}
	</p>
	<h1 class="font-heading text-3xl">{greeting}</h1>
	{#if orderId}<p class="text-sm text-muted-foreground">
			{m.checkout_order({ orderId })}
		</p>{/if}<Button onclick={() => onContinue?.()}>{m.checkout_continue_shopping()}</Button>
</section>
