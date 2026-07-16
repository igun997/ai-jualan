<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CatalogComposition from '$lib/components/storefront/product/CatalogComposition.svelte';
	import { products } from '$lib/components/storefront/fixtures';

	const { Story } = defineMeta({
		title: 'Storefront/Catalog composition',
		component: CatalogComposition,
		tags: ['autodocs'],
		args: { products }
	});
</script>

<Story name="Desktop" />
<Story name="Mobile filters" parameters={{ viewport: { defaultViewport: 'mobile' } }} />
<Story name="Loading" args={{ gridState: 'loading' }} />
<Story name="Error" args={{ gridState: 'error' }} />
