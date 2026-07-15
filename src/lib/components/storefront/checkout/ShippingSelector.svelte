<script lang="ts">
	import { formatMoney, type ShippingOption } from '../domain';
	import { checkoutActions } from '$lib/stores/checkout';
	interface Props {
		options: ShippingOption[];
		selectedId?: string;
		onSelect?: (option: ShippingOption) => void;
	}
	let { options, selectedId = $bindable(), onSelect }: Props = $props();
	function select(option: ShippingOption) {
		selectedId = option.id;
		checkoutActions.selectShipping(option);
		onSelect?.(option);
	}
</script>

<div class="grid gap-2">
	{#each options as option (option.id)}<button
			type="button"
			aria-pressed={selectedId === option.id}
			onclick={() => select(option)}
			class="flex items-center justify-between rounded-xl border p-4 text-left hover:bg-muted aria-pressed:border-primary aria-pressed:bg-muted"
			><span
				><span class="block font-medium">{option.label}</span><span
					class="text-sm text-muted-foreground">{option.description}</span
				></span
			><span class="font-medium">{formatMoney(option.price)}</span></button
		>{/each}
</div>
