<script lang="ts">
	import { DeliveryTruck01Icon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import { Button } from '$lib/components/ui/button';
	import { getLocale } from '$lib/paraglide/runtime';
	import { localizeInternalHref } from '$lib/i18n/links';
	import { cn } from '$lib/utils';

	interface Props {
		label: string;
		href?: string;
		class?: string;
		onSelect?: () => void;
	}

	let { label, href, class: className, onSelect }: Props = $props();
	let locale = $derived(getLocale());
</script>

<aside
	class={cn(
		'border-border bg-secondary text-secondary-foreground flex min-h-11 items-center justify-center rounded-xl border px-4 py-2.5 text-center text-sm',
		className
	)}
>
	{#if href}
		<Button
			variant="link"
			class="h-auto max-w-full gap-2 rounded-md px-0 py-0 text-secondary-foreground whitespace-normal hover:bg-transparent hover:text-secondary-foreground"
			href={localizeInternalHref(href, locale)}
			onclick={onSelect}
		>
			<HugeiconsIcon icon={DeliveryTruck01Icon} aria-hidden="true" class="size-4" />
			<span>{label}</span>
		</Button>
	{:else}
		<p class="inline-flex items-center gap-2 font-medium">
			<HugeiconsIcon icon={DeliveryTruck01Icon} aria-hidden="true" class="size-4" />
			{label}
		</p>
	{/if}
</aside>
