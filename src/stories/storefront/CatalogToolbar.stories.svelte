<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CatalogToolbar from '$lib/components/storefront/product/CatalogToolbar.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Catalog toolbar',
		component: CatalogToolbar,
		tags: ['autodocs'],
		args: {
			title: 'Browse PC builds and gear',
			resultCount: 32,
			sort: 'featured',
			showFilters: true
		},
		argTypes: {
			onSortChange: { action: 'sort changed' },
			onFiltersOpen: { action: 'filters opened' }
		}
	});
</script>

<Story name="Desktop" />
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }} />
