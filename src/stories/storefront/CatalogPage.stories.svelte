<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CatalogPage from '$lib/components/storefront/catalog/CatalogPage.svelte';
	import { defaultCatalogQuery } from '$lib/components/storefront/catalog/query';
	import { products } from '$lib/components/storefront/fixtures';
	import type { CatalogResult } from '$lib/server/storefront/catalog-repository';

	const catalog: CatalogResult = {
		products,
		categories: [
			{ id: 'travel', label: 'Travel' },
			{ id: 'footwear', label: 'Footwear' }
		],
		variants: [
			{ id: 'natural', label: 'Natural' },
			{ id: '39', label: '39' }
		],
		maxPrice: 9990000,
		pagination: { page: 1, pageCount: 1, pageSize: 12, total: products.length }
	};
	const { Story } = defineMeta({
		title: 'Storefront/Catalog page',
		component: CatalogPage,
		tags: ['autodocs'],
		args: {
			catalog,
			query: defaultCatalogQuery,
			queryHref: () => '#',
			productHref: () => '#',
			onQueryChange: undefined,
			onAddToCart: undefined,
			onRetry: undefined
		},
		argTypes: {
			onQueryChange: { action: 'query change' },
			onAddToCart: { action: 'add to cart' },
			onRetry: { action: 'retry' }
		}
	});
</script>

<Story name="Populated desktop" />
<Story name="Populated mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }} />
<Story
	name="Empty"
	args={{ catalog: { ...catalog, products: [], pagination: { ...catalog.pagination, total: 0 } } }}
/>
<Story name="Loading" args={{ catalog: undefined, status: 'loading' }} />
<Story name="Error" args={{ catalog: undefined, status: 'error' }} />
