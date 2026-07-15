<script lang="ts">
	import type { PaymentMethod } from '../domain';
	import { checkoutActions } from '$lib/stores/checkout';
	interface Props {
		methods: PaymentMethod[];
		selectedId?: string;
		onSelect?: (method: PaymentMethod) => void;
	}
	let { methods, selectedId = $bindable(), onSelect }: Props = $props();
	function select(method: PaymentMethod) {
		selectedId = method.id;
		checkoutActions.selectPayment(method);
		onSelect?.(method);
	}
</script>

<div class="grid gap-2">
	{#each methods as method (method.id)}<button
			type="button"
			aria-pressed={selectedId === method.id}
			onclick={() => select(method)}
			class="rounded-xl border p-4 text-left hover:bg-muted aria-pressed:border-primary aria-pressed:bg-muted"
			><span class="block font-medium">{method.label}</span><span
				class="text-sm text-muted-foreground">{method.description}</span
			></button
		>{/each}
</div>
