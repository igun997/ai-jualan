<script lang="ts">
	import { Menu01Icon, ShoppingCart01Icon } from '@hugeicons/core-free-icons';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import * as Sheet from '$lib/components/ui/sheet';
	import { Button } from '$lib/components/ui/button';
	import { cn } from '$lib/utils';

	interface Props {
		brand?: string;
		brandHref?: string;
		/** Comma-separated "Label|/href" pairs, e.g. "Shop|/shop, About|/about". */
		links?: string;
		ctaLabel?: string;
		ctaHref?: string;
		class?: string;
	}

	let {
		brand = 'Shopframe',
		brandHref = '/',
		links = 'Shop|/shop, Collections|/collections, About|/about',
		ctaLabel = 'Cart',
		ctaHref = '/cart',
		class: className
	}: Props = $props();

	let open = $state(false);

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

<header
	class={cn(
		'sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur',
		className
	)}
>
	<nav
		class="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
	>
		<a href={brandHref} class="font-heading text-lg font-semibold tracking-tight">{brand}</a>

		<!-- Desktop links -->
		<ul class="hidden items-center gap-6 md:flex">
			{#each items as item (item.href)}
				<li>
					<a
						href={item.href}
						class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
						>{item.label}</a
					>
				</li>
			{/each}
		</ul>

		<div class="flex items-center gap-2">
			{#if ctaLabel}
				<Button href={ctaHref} size="sm" class="gap-2">
					<HugeiconsIcon icon={ShoppingCart01Icon} aria-hidden="true" class="size-4" />
					<span class="hidden sm:inline">{ctaLabel}</span>
				</Button>
			{/if}

			<!-- Mobile menu -->
			<Sheet.Root bind:open>
				<Sheet.Trigger class="md:hidden">
					{#snippet child({ props })}
						<Button {...props} size="icon-sm" variant="outline" aria-label="Open menu">
							<HugeiconsIcon icon={Menu01Icon} aria-hidden="true" class="size-4" />
						</Button>
					{/snippet}
				</Sheet.Trigger>
				<Sheet.Content side="right" class="w-72">
					<Sheet.Header>
						<Sheet.Title>{brand}</Sheet.Title>
					</Sheet.Header>
					<ul class="mt-4 grid gap-1 px-4">
						{#each items as item (item.href)}
							<li>
								<a
									href={item.href}
									onclick={() => (open = false)}
									class="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent"
									>{item.label}</a
								>
							</li>
						{/each}
					</ul>
				</Sheet.Content>
			</Sheet.Root>
		</div>
	</nav>
</header>
