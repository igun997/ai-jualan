<script lang="ts">
	import {
		Home01Icon,
		Menu01Icon,
		SearchIcon,
		CircleQuestionMarkIcon,
		ShoppingCart01Icon,
		UserIcon
	} from '@hugeicons/core-free-icons';
	import { onMount } from 'svelte';
	import * as Sheet from '$lib/components/ui/sheet';
	import CartPanel from './CartPanel.svelte';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import { HugeiconsIcon } from '@hugeicons/svelte';
	import type { StorefrontLocale } from '$lib/server/i18n/default-locale';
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
		helpItems?: NavLink[];
		cartCount?: number;
		brands?: BrandSearchResult[];
		products?: ProductSearchResult[];
		searchHref?: string;
		accountHref?: string;
		currentPath?: string;
		locale?: StorefrontLocale;
		onSearch?: (query: string) => Promise<SearchResults>;
	}
	let {
		logo,
		categories = [],
		mobileItems = [],
		helpItems = [],
		cartCount = 0,
		brands = [],
		products = [],
		searchHref = '/search',
		accountHref = '/account',
		currentPath = '/',
		locale = 'en',
		onSearch
	}: Props = $props();
	let query = $state('');
	let open = $state(false);
	let mobileSearchOpen = $state(false);
	let loading = $state(false);
	let remote = $state<SearchResults | null>(null);
	let request = 0;
	let shopMenu: HTMLDetailsElement;
	let cartMenu: HTMLDetailsElement;
	let searchContainer: HTMLDivElement;
	onMount(() => {
		function closeOutside(event: PointerEvent) {
			const target = event.target as Node;
			if (shopMenu?.open && !shopMenu.contains(target)) shopMenu.open = false;
			if (cartMenu?.open && !cartMenu.contains(target)) cartMenu.open = false;
			if (open && !searchContainer?.contains(target)) open = false;
		}
		function closeEscape(event: KeyboardEvent) {
			if (event.key !== 'Escape') return;
			if (shopMenu) shopMenu.open = false;
			if (cartMenu) cartMenu.open = false;
			open = false;
		}
		document.addEventListener('pointerdown', closeOutside);
		document.addEventListener('keydown', closeEscape);
		return () => {
			document.removeEventListener('pointerdown', closeOutside);
			document.removeEventListener('keydown', closeEscape);
		};
	});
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
		<details bind:this={shopMenu} class="group hidden md:block">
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
		<div bind:this={searchContainer} class="relative hidden flex-1 md:block">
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
			<LanguageSwitcher {currentPath} currentLocale={locale} />
			<a aria-label="Account" class="rounded-full p-2 hover:bg-muted" href={accountHref}
				><HugeiconsIcon icon={UserIcon} aria-hidden="true" class="size-5" /></a
			>
			<details bind:this={cartMenu} class="relative">
				<summary aria-label="Cart" class="relative list-none rounded-full p-2 hover:bg-muted"
					><HugeiconsIcon
						icon={ShoppingCart01Icon}
						aria-hidden="true"
						class="size-5"
					/>{#if cartCount}<span
							class="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground"
							>{cartCount}</span
						>{/if}</summary
				>
				<div class="absolute right-0 top-11 z-30 w-96 rounded-xl border bg-popover shadow-xl">
					<CartPanel />
				</div>
			</details>
		</nav>
		<Sheet.Root
			><Sheet.Trigger aria-label="Cart" class="relative ml-auto rounded-full p-2 md:hidden"
				><HugeiconsIcon
					icon={ShoppingCart01Icon}
					aria-hidden="true"
					class="size-5"
				/>{#if cartCount}<span
						class="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground"
						>{cartCount}</span
					>{/if}</Sheet.Trigger
			><Sheet.Content side="bottom" class="h-[100dvh] max-w-none rounded-none"
				><Sheet.Header
					><Sheet.Title>Cart</Sheet.Title><Sheet.Description
						>Review items before checkout.</Sheet.Description
					></Sheet.Header
				><CartPanel /></Sheet.Content
			></Sheet.Root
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
				<LanguageSwitcher {currentPath} currentLocale={locale} class="mb-2" />
				{#each categories as group (group.label)}<a
						class="rounded-xl px-3 py-3 hover:bg-muted"
						href={group.links[0]?.href ?? '#'}>{group.label}</a
					>{/each}
			</div></Sheet.Content
		></Sheet.Root
	>
	<Sheet.Root bind:open={mobileSearchOpen}
		><Sheet.Trigger
			aria-label="Search"
			class="justify-self-center grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg"
			><HugeiconsIcon icon={SearchIcon} aria-hidden="true" class="size-5" /></Sheet.Trigger
		><Sheet.Content
			side="bottom"
			class="bottom-auto top-12 mx-auto h-[min(40rem,calc(100dvh-6rem))] w-[calc(100%-2rem)] max-w-xl rounded-2xl border"
			><Sheet.Header
				><Sheet.Title>Search storefront</Sheet.Title><Sheet.Description
					>Find products and brands.</Sheet.Description
				></Sheet.Header
			>
			<div class="relative px-4 pb-4">
				<HugeiconsIcon
					icon={SearchIcon}
					aria-hidden="true"
					class="pointer-events-none absolute left-7 top-3 size-4 text-muted-foreground"
				/><input
					aria-label="Search products and brands"
					bind:value={query}
					oninput={handleInput}
					placeholder="Search products and brands"
					class="h-10 w-full rounded-lg border bg-muted/40 py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
				/>
			</div>
			<div class="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
				{#if loading}<p class="p-3 text-sm text-muted-foreground">
						Searching…
					</p>{:else if query && (results.brands.length || results.products.length)}{#if results.brands.length}<p
							class="px-2 pb-2 text-xs font-medium text-muted-foreground"
						>
							Brands
						</p>
						{#each results.brands as brand (brand.id)}<a
								onclick={() => (mobileSearchOpen = false)}
								class="block rounded-lg px-2 py-3 text-sm hover:bg-muted"
								href={brand.href}>{brand.name}</a
							>{/each}{/if}{#if results.products.length}<p
							class="px-2 pb-2 pt-4 text-xs font-medium text-muted-foreground"
						>
							Products
						</p>
						{#each results.products as product (product.id)}<a
								onclick={() => (mobileSearchOpen = false)}
								class="flex items-center gap-3 rounded-lg p-2 hover:bg-muted"
								href={product.href}
								><img
									class="size-12 rounded-md object-cover"
									src={product.image}
									alt={product.name}
								/><span class="min-w-0 flex-1 truncate text-sm">{product.name}</span><span
									class="text-sm text-muted-foreground">{product.price}</span
								></a
							>{/each}{/if}{:else if query}<p class="p-3 text-sm text-muted-foreground">
						No matches found.
					</p>{:else}<p class="p-3 text-sm text-muted-foreground">
						Start typing to search products and brands.
					</p>{/if}
			</div></Sheet.Content
		></Sheet.Root
	>
	<a
		aria-label="Account"
		class="grid place-items-center rounded-xl p-2 text-muted-foreground hover:bg-muted"
		href={accountHref}><HugeiconsIcon icon={UserIcon} aria-hidden="true" class="size-5" /></a
	>
	<Sheet.Root
		><Sheet.Trigger
			aria-label="Help"
			class="grid place-items-center rounded-xl p-2 text-muted-foreground hover:bg-muted"
			><HugeiconsIcon
				icon={CircleQuestionMarkIcon}
				aria-hidden="true"
				class="size-5"
			/></Sheet.Trigger
		><Sheet.Content side="bottom" class="rounded-t-3xl"
			><Sheet.Header
				><Sheet.Title>How can we help?</Sheet.Title><Sheet.Description
					>Support and storefront information.</Sheet.Description
				></Sheet.Header
			>
			<div class="grid gap-2 p-4">
				<LanguageSwitcher {currentPath} currentLocale={locale} class="mb-2" />
				{#each helpItems as item (item.label)}<a
						class="rounded-xl px-3 py-3 hover:bg-muted"
						href={item.href}>{item.label}</a
					>{:else}<p class="px-3 py-3 text-sm text-muted-foreground">
						No help links available.
					</p>{/each}
			</div></Sheet.Content
		></Sheet.Root
	>
</nav>
