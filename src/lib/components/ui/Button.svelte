<script lang="ts">
	import { LoaderCircle } from 'lucide-svelte';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from './utils';

	interface Props extends HTMLButtonAttributes {
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
		size?: 'sm' | 'md' | 'lg';
		loading?: boolean;
		leading?: Snippet;
		trailing?: Snippet;
		children?: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		loading = false,
		leading,
		trailing,
		children,
		class: className,
		disabled = false,
		...rest
	}: Props = $props();

	const variants = {
		primary: 'bg-zinc-950 text-white hover:bg-zinc-800',
		secondary: 'bg-zinc-100 text-zinc-950 hover:bg-zinc-200',
		outline: 'border border-zinc-300 bg-white text-zinc-950 hover:bg-zinc-50',
		ghost: 'text-zinc-950 hover:bg-zinc-100',
		danger: 'bg-red-600 text-white hover:bg-red-700'
	};

	const sizes = {
		sm: 'h-8 gap-1.5 px-3 text-sm',
		md: 'h-10 gap-2 px-4 text-sm',
		lg: 'h-12 gap-2 px-5 text-base'
	};
</script>

<button
	{...rest}
	disabled={disabled || loading}
	aria-busy={loading || undefined}
	class={[
		cn(
			'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
			variants[variant],
			sizes[size]
		),
		className
	]}
>
	{#if loading}
		<LoaderCircle aria-hidden="true" class="size-4 animate-spin" />
	{:else if leading}
		<span aria-hidden="true" class="inline-flex size-4 shrink-0">{@render leading()}</span>
	{/if}
	{@render children?.()}
	{#if !loading && trailing}
		<span aria-hidden="true" class="inline-flex size-4 shrink-0">{@render trailing()}</span>
	{/if}
</button>
