<script lang="ts">
	import CatalogComposition from '$lib/components/storefront/product/CatalogComposition.svelte';
	import StorefrontFooter from '$lib/components/storefront/StorefrontFooter.svelte';
	import StorefrontNav from '$lib/components/storefront/StorefrontNav.svelte';
	import StorefrontPageShell from '$lib/components/storefront/layout/StorefrontPageShell.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let title = $derived(
		data.query.filters.categoryId
			? `${data.query.filters.categoryId} PC gear`
			: 'PC builds and gear'
	);
</script>

<svelte:head>
	<title>{title} | Svelte Shopframe</title>
	<meta
		name="description"
		content="Compare PC hardware with clear configuration, price, rating, and delivery evidence."
	/>
	<link rel="canonical" href={data.canonicalUrl} />
</svelte:head>

<StorefrontNav {...data.navigation} currentPath="/collections" locale={data.locale} />
<StorefrontPageShell layout="contained" class="py-8">
	<CatalogComposition products={data.products} />
</StorefrontPageShell>
<StorefrontFooter {...data.footer} />
