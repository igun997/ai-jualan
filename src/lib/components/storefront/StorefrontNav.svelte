<script lang="ts">
	import {
		Home01Icon,
		Menu01Icon,
		SearchIcon,
		ShoppingCart01Icon,
		UserIcon
	} from '@hugeicons/core-free-icons';
	import * as Sheet from '$lib/components/ui/sheet';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import type {
		BrandSearchResult,
		MegaMenuGroup,
		NavLink,
		ProductSearchResult,
		SearchResults
	} from './types';
	interface Props {
		logo: NavLink;
		categories?: MegaMenuGroup[];
		mobileItems?: NavLink[];
		cartCount?: number;
		brands?: BrandSearchResult[];
		products?: ProductSearchResult[];
		searchHref?: string;
		accountHref?: string;
		cartHref?: string;
		onSearch?: (query: string) => Promise<SearchResults>;
	}
	let {
		logo,
		categories = [],
		mobileItems = [],
		cartCount = 0,
		brands = [],
		products = [],
		searchHref = '/search',
		accountHref = '/account',
		cartHref = '/cart',
		onSearch
	}: Props = $props();
	let query = $state('');
	let open = $state(false);
	let loading = $state(false);
	let remote = $state<SearchResults | null>(null);
	let request = 0;
	let local = $derived({
		brands: brands.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
		products: products.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()))
	});
	let results = $derived(remote ?? local);
	async function search() {
		if (!onSearch || !query.trim()) return;
		const id = ++request;
		loading = true;
		try {
			const value = await onSearch(query);
			if (id === request) remote = value;
		} finally {
			if (id === request) loading = false;
		}
	}
	function handleInput() {
		remote = null;
		open = true;
		void search();
	}
</script>

<header class="border-b bg-background text-foreground">
	<div class="mx-auto flex h-16 max-w-7xl items-center gap-5 px-4">
		<a href={logo.href} class="shrink-0 text-lg font-semibold tracking-tight">{logo.label}</a>
		<details class="group hidden md:block">
			<summary
				class="cursor-pointer list-none rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
				>Shop</summary
			>
			<div class="absolute left-0 right-0 top-16 z-20 border-y bg-background shadow-xl">
				<div class="mx-auto grid max-w-7xl grid-cols-4 gap-10 px-8 py-10">
					{#each categories as group (group.label)}<section>
							<h2 class="mb-3 text-sm font-semibold">{group.label}</h2>
							<ul class="grid gap-2">
								{#each group.links as link (link.label)}<li>
										<a class="text-sm text-muted-foreground hover:text-foreground" href={link.href}
											>{link.label}</a
										>
									</li>{/each}
							</ul>
						</section>{/each}
				</div>
			</div>
		</details>
		<div class="relative hidden flex-1 md:block">
			<form action={searchHref}>
				<input
					aria-label="Search products and brands"
					name="q"
					bind:value={query}
					oninput={handleInput}
					onfocus={() => (open = true)}
					onkeydown={(event) => event.key === 'Escape' && (open = false)}
					placeholder="Search products and brands"
					class="h-10 w-full rounded-full border bg-muted/40 py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
				/>
				<HugeiconsIcon
					icon={SearchIcon}
					aria-hidden="true"
					class="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground"
				/>
			</form>
			{#if open && query}<div
					class="absolute z-30 mt-2 w-full rounded-xl border bg-popover p-3 shadow-lg"
				>
					{#if loading}<p class="p-3 text-sm text-muted-foreground">
							Searching…
						</p>{:else if results.brands.length || results.products.length}{#if results.brands.length}<p
								class="px-2 pb-2 text-xs font-medium text-muted-foreground"
							>
								Brands
							</p>
							{#each results.brands as brand (brand.id)}<a
									class="block rounded-lg px-2 py-2 text-sm hover:bg-muted"
									href={brand.href}>{brand.name}</a
								>{/each}{/if}{#if results.products.length}<p
								class="px-2 pb-2 pt-3 text-xs font-medium text-muted-foreground"
							>
								Products
							</p>
							{#each results.products as product (product.id)}<a
									class="flex items-center gap-3 rounded-lg p-2 hover:bg-muted"
									href={product.href}
									><img
										class="size-10 rounded-md object-cover"
										src={product.image}
										alt={product.name}
									/><span class="min-w-0 flex-1 truncate text-sm">{product.name}</span><span
										class="text-sm text-muted-foreground">{product.price}</span
									></a
								>{/each}{/if}{:else}<p class="p-3 text-sm text-muted-foreground">
							No matches found.
						</p>{/if}
				</div>{/if}
		</div>
		<nav class="ml-auto hidden items-center gap-1 md:flex">
			<a aria-label="Account" class="rounded-full p-2 hover:bg-muted" href={accountHref}
				><HugeiconsIcon icon={UserIcon} aria-hidden="true" class="size-5" /></a
			>
			<a aria-label="Cart" class="relative rounded-full p-2 hover:bg-muted" href={cartHref}
				><HugeiconsIcon
					icon={ShoppingCart01Icon}
					aria-hidden="true"
					class="size-5"
				/>{#if cartCount}<span
						class="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground"
						>{cartCount}</span
					>{/if}</a
			>
		</nav>
		<a aria-label="Cart" class="relative ml-auto rounded-full p-2 md:hidden" href={cartHref}
			><HugeiconsIcon
				icon={ShoppingCart01Icon}
				aria-hidden="true"
				class="size-5"
			/>{#if cartCount}<span
					class="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground"
					>{cartCount}</span
				>{/if}</a
		>
	</div>
</header>
<nav
	aria-label="Mobile navigation"
	class="fixed inset-x-4 bottom-4 z-30 grid grid-cols-5 items-center rounded-2xl border bg-background p-2 shadow-lg md:hidden"
>
	<a
		aria-label="Home"
		class="grid place-items-center rounded-xl p-2 text-muted-foreground hover:bg-muted"
		href={mobileItems[0]?.href ?? '/'}
		><HugeiconsIcon icon={Home01Icon} aria-hidden="true" class="size-5" /></a
	>
	<Sheet.Root
		><Sheet.Trigger
			class="grid place-items-center rounded-xl p-2 text-muted-foreground hover:bg-muted"
			aria-label="Shop"
			><HugeiconsIcon icon={Menu01Icon} aria-hidden="true" class="size-5" /></Sheet.Trigger
		><Sheet.Content side="bottom" class="rounded-t-3xl"
			><Sheet.Header
				><Sheet.Title>Shop categories</Sheet.Title><Sheet.Description
					>Browse storefront collections.</Sheet.Description
				></Sheet.Header
			>
			<div class="grid gap-2 p-4">
				{#each categories as group (group.label)}<a
						class="rounded-xl px-3 py-3 hover:bg-muted"
						href={group.links[0]?.href ?? '#'}>{group.label}</a
					>{/each}
			</div></Sheet.Content
		></Sheet.Root
	>
	<a
		aria-label="Search"
		class="justify-self-center grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg"
		href={searchHref}><HugeiconsIcon icon={SearchIcon} aria-hidden="true" class="size-5" /></a
	>
	<a
		aria-label="Account"
		class="grid place-items-center rounded-xl p-2 text-muted-foreground hover:bg-muted"
		href={accountHref}><HugeiconsIcon icon={UserIcon} aria-hidden="true" class="size-5" /></a
	>
	<a
		aria-label="Cart"
		class="relative grid place-items-center rounded-xl p-2 text-muted-foreground hover:bg-muted"
		href={cartHref}
		><HugeiconsIcon
			icon={ShoppingCart01Icon}
			aria-hidden="true"
			class="size-5"
		/>{#if cartCount}<span
				class="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground"
				>{cartCount}</span
			>{/if}</a
	>
</nav>
