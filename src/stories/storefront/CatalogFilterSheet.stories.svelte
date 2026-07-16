<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CatalogFilterSheet from '$lib/components/storefront/product/CatalogFilterSheet.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Catalog filter sheet',
		component: CatalogFilterSheet,
		tags: ['autodocs']
	});
</script>

<script lang="ts">
	const categories = [
		{ id: 'laptops', label: 'Laptops' },
		{ id: 'desktops', label: 'Desktop PCs' },
		{ id: 'components', label: 'PC Components' },
		{ id: 'accessories', label: 'Accessories' }
	];
	const variants = [{ id: '16GB / 512GB', label: '16GB / 512GB' }];
	let open = $state(true);
	let filters = $state({ minPrice: 0, maxPrice: 50000000, minRating: 0 });
</script>

<Story name="Open"
	><CatalogFilterSheet bind:open {categories} {variants} bind:filters maxPrice={50000000} /></Story
>
