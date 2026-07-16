<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { m } from '$lib/paraglide/messages';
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
	<Input
		aria-label={m.checkout_coupon_label()}
		bind:value={code}
		placeholder={m.checkout_coupon_label()}
	/><Button variant="outline" onclick={apply}>{m.checkout_apply()}</Button>
</div>
