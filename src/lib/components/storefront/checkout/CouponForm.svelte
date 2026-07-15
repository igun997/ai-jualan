<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	interface Props {
		onApply?: (code: string) => void;
	}
	let { onApply }: Props = $props();
	let code = $state('');
	function apply() {
		if (code.trim()) onApply?.(code.trim());
	}
</script>

<div class="flex gap-2">
	<Input aria-label="Coupon code" bind:value={code} placeholder="Coupon code" /><Button
		variant="outline"
		onclick={apply}>Apply</Button
	>
</div>
