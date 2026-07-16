<script lang="ts">
	import CatalogComposition from '$lib/components/storefront/product/CatalogComposition.svelte';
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

<StorefrontPageShell layout="contained">
	<CatalogComposition products={data.products} />
</StorefrontPageShell>
