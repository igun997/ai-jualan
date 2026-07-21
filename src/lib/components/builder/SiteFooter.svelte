<script lang="ts">
	import { cn } from '$lib/utils';

	interface Props {
		brand?: string;
		tagline?: string;
		/** Comma-separated "Label|/href" pairs. */
		links?: string;
		copyright?: string;
		class?: string;
	}

	let {
		brand = 'Shopframe',
		tagline = 'Beautiful storefronts, built visually.',
		links = 'Shop|/shop, About|/about, Contact|/contact, Privacy|/privacy',
		copyright = '© 2026 Shopframe. All rights reserved.',
		class: className
	}: Props = $props();

	const items = $derived(
		links
			.split(',')
			.map((raw) => raw.trim())
			.filter(Boolean)
			.map((raw) => {
				const [label, href = '#'] = raw.split('|').map((s) => s.trim());
				return { label, href };
			})
	);
</script>

<footer class={cn('w-full border-t border-border bg-muted/40', className)}>
	<div
		class="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-start lg:px-8"
	>
		<div class="grid gap-2">
			<span class="font-heading text-lg font-semibold">{brand}</span>
			<p class="max-w-sm text-sm text-muted-foreground">{tagline}</p>
		</div>
		<nav class="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
			{#each items as item (item.href)}
				<a
					href={item.href}
					class="text-sm text-muted-foreground transition-colors hover:text-foreground"
					>{item.label}</a
				>
			{/each}
		</nav>
	</div>
	<div class="border-t border-border">
		<p class="mx-auto w-full max-w-7xl px-4 py-4 text-xs text-muted-foreground sm:px-6 lg:px-8">
			{copyright}
		</p>
	</div>
</footer>
