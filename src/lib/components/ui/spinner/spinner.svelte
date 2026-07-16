<script lang="ts">
	import { Loading03Icon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { cn } from '$lib/utils.js';
	import { m } from '$lib/paraglide/messages';

	interface Props {
		class?: string;
		role?: string;
		'data-icon'?: string;
	}

	let { class: className, role = 'status', 'data-icon': dataIcon }: Props = $props();
</script>

<HugeiconsIcon
	icon={Loading03Icon}
	strokeWidth={2}
	{role}
	aria-label={m.spinner_loading()}
	data-icon={dataIcon}
	class={cn('size-4 animate-spin', className)}
/>
