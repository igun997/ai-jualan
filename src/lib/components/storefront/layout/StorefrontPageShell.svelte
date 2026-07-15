<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Layout = 'full' | 'contained' | 'split';
	type Element = 'div' | 'main' | 'section';

	interface Props {
		layout?: Layout;
		as?: Element;
		class?: string;
		children: Snippet;
	}

	let { layout = 'contained', as = 'div', class: className, children }: Props = $props();

	const layoutClasses: Record<Layout, string> = {
		full: 'w-full',
		contained: 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
		split: 'mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8'
	};
</script>

<svelte:element this={as} class={cn(layoutClasses[layout], className)}
	>{@render children()}</svelte:element
>
