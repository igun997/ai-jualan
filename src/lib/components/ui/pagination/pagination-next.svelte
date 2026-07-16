<script lang="ts">
	import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils.js';
	import { buttonVariants } from '$lib/components/ui/button/index.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: PaginationPrimitive.NextButtonProps = $props();
</script>

<PaginationPrimitive.NextButton
	bind:ref
	aria-label="Go to next page"
	data-slot="pagination-next"
	class={cn(buttonVariants({ variant: 'ghost', size: 'default' }), className)}
	{...restProps}
>
	<span class="hidden sm:block">Next</span>
	<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" aria-hidden="true" />
</PaginationPrimitive.NextButton>
