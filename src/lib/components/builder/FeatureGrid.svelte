<script lang="ts">
	import type { BuilderRenderContext } from 'svelte-page-builder';
	import { cn } from '$lib/utils';
	import { revealStagger } from './motion';

	interface Props {
		overline?: string;
		heading?: string;
		subheading?: string;
		columns?: 2 | 3 | 4;
		class?: string;
		builder?: BuilderRenderContext;
	}

	let {
		overline = '',
		heading = '',
		subheading = '',
		columns = 3,
		class: className,
		builder
	}: Props = $props();

	const Slot = $derived(builder?.Slot);
	const isEditing = $derived(builder?.isEditing ?? false);
	const gridCols = $derived(
		columns === 2
			? 'sm:grid-cols-2'
			: columns === 4
				? 'sm:grid-cols-2 lg:grid-cols-4'
				: 'sm:grid-cols-2 lg:grid-cols-3'
	);
	const hasHeader = $derived(Boolean(overline || heading || subheading));
</script>

<section class={cn('mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:px-8', className)}>
	{#if hasHeader}
		<header
			class="mx-auto grid max-w-2xl gap-3 text-center"
			use:revealStagger={{ each: 0.08, distance: 20 }}
		>
			{#if overline}
				<p class="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
					{overline}
				</p>
			{/if}
			{#if heading}
				<h2 class="font-heading text-3xl leading-tight text-balance sm:text-4xl">{heading}</h2>
			{/if}
			{#if subheading}
				<p class="text-base leading-7 text-muted-foreground">{subheading}</p>
			{/if}
		</header>
	{/if}
	{#if Slot}
		{#if isEditing}
			<Slot name="items" class={cn('grid gap-6', gridCols)} />
		{:else}
			<div use:revealStagger={{ selector: '[data-builder-slot] > *', each: 0.1, distance: 28 }}>
				<Slot name="items" class={cn('grid gap-6', gridCols)} />
			</div>
		{/if}
	{/if}
</section>
