<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CatalogPage from '$lib/components/storefront/catalog/CatalogPage.svelte';
	import { defaultCatalogQuery } from '$lib/components/storefront/catalog/query';
	import { products } from '$lib/components/storefront/fixtures';
	import type { CatalogResult } from '$lib/server/storefront/catalog-repository';

	const catalog: CatalogResult = {
		products: products.slice(0, 12),
		categories: [
			{ id: 'processor', label: 'Processor' },
			{ id: 'motherboard', label: 'Motherboard' },
			{ id: 'graphics-card', label: 'Graphics Card' },
			{ id: 'memory', label: 'Memory' },
			{ id: 'storage', label: 'Storage' },
			{ id: 'power-supply', label: 'Power Supply' },
			{ id: 'pc-case', label: 'PC Case' },
			{ id: 'notebook', label: 'Notebook' }
		],
		variants: [
			{ id: 'box', label: 'Box' },
			{ id: 'tray', label: 'Tray' },
			{ id: 'black', label: 'Black' },
			{ id: 'white', label: 'White' }
		],
		maxPrice: 18499000,
		pagination: { page: 1, pageCount: 2, pageSize: 12, total: products.length }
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
