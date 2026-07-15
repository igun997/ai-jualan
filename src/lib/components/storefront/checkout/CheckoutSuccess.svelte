<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	interface Props {
		greeting?: string;
		orderId?: string;
		onContinue?: () => void;
	}
	let { greeting = 'Your order is confirmed', orderId, onContinue }: Props = $props();
</script>

<section class="grid max-w-lg gap-4 text-center">
	<p class="text-sm uppercase tracking-[0.14em] text-muted-foreground">Payment received</p>
	<h1 class="font-heading text-3xl">{greeting}</h1>
	{#if orderId}<p class="text-sm text-muted-foreground">Order {orderId}</p>{/if}<Button
		onclick={() => onContinue?.()}>Continue shopping</Button
	>
</section>
