<script lang="ts">
	interface Props {
		label: string;
		href?: string;
		onSelect?: () => void;
	}

	let { label, href, onSelect }: Props = $props();
</script>

<aside
	class="border-y border-border bg-secondary px-4 py-3 text-center text-sm text-secondary-foreground"
>
	{#if href}
		<a
			class="font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
			{href}
			onclick={onSelect}>{label}</a
		>
	{:else}
		<p>{label}</p>
	{/if}
</aside>
