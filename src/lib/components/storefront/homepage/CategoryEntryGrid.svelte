<script lang="ts">
	import type { HomepageCategory } from './types';

	interface Props {
		title: string;
		categories?: HomepageCategory[];
		onSelect?: (category: HomepageCategory) => void;
	}

	let { title, categories = [], onSelect }: Props = $props();
</script>

<section class="grid gap-5" aria-label={title}>
	<h2 class="font-heading text-2xl sm:text-3xl">{title}</h2>
	{#if categories.length}
		<nav class="grid gap-4 sm:grid-cols-2" aria-label={title}>
			{#each categories as category (`${category.href}-${category.label}`)}
				<a
					href={category.href}
					onclick={() => onSelect?.(category)}
					class="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					<img
						src={category.image}
						alt={category.imageAlt}
						class="absolute inset-0 -z-10 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
					/>
					<div class="absolute inset-0 -z-10 bg-foreground/35"></div>
					<span class="absolute inset-x-0 bottom-0 p-5 font-heading text-2xl text-background"
						>{category.label}</span
					>
				</a>
			{/each}
		</nav>
	{:else}
		<p
			class="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground"
		>
			No categories are available yet.
		</p>
	{/if}
</section>
