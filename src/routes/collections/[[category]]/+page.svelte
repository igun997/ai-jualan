<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import StorefrontNav from '$lib/components/storefront/StorefrontNav.svelte';
	import CatalogPage from '$lib/components/storefront/catalog/CatalogPage.svelte';
	import {
		serializeCatalogQuery,
		type CatalogQuery
	} from '$lib/components/storefront/catalog/query';
	import { localizeInternalHref } from '$lib/i18n/links';
	import { m } from '$lib/paraglide/messages';
	import { cartActions } from '$lib/stores/cart';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function catalogHref(query: CatalogQuery) {
		const { categoryIds, ...searchQuery } = query;
		const [categoryId] = categoryIds;
		const path =
			categoryIds.length === 1 && categoryId ? `/collections/${categoryId}` : '/collections';
		const search = serializeCatalogQuery({
			...searchQuery,
			categoryIds: categoryIds.length === 1 ? [] : categoryIds
		}).toString();
		return `${path}${search ? `?${search}` : ''}`;
	}

	function addToCart(product: (typeof data.catalog.products)[number]) {
		cartActions.add({
			product,
			variantId: product.variants.find((variant) => variant.available)?.id
		});
	}
</script>

<svelte:head>
	<title>{m.catalog_title()} | Svelte Shopframe</title>
	<meta name="description" content={m.catalog_description()} />
	<link rel="canonical" href={page.url.href} />
</svelte:head>

<StorefrontNav
	logo={data.navigation.logo}
	categories={data.navigation.categories}
	mobileItems={data.navigation.mobileItems}
	helpItems={data.navigation.helpItems}
	accountHref={data.navigation.accountHref}
	searchHref={data.navigation.searchHref}
	locale={data.locale}
/>
<main class="mx-auto w-full max-w-7xl px-4 py-8 pb-24 sm:px-6 sm:py-12 lg:px-8">
	<CatalogPage
		catalog={data.catalog}
		query={data.query}
		queryHref={(query) => localizeInternalHref(catalogHref(query), data.locale)}
		onQueryChange={(query) => goto(localizeInternalHref(catalogHref(query), data.locale))}
		productHref={(product) => `/products/${product.slug}`}
		onAddToCart={addToCart}
	/>
</main>
