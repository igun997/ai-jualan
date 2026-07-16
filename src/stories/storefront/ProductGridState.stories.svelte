<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ProductGridState from '$lib/components/storefront/product/ProductGridState.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Product grid state',
		component: ProductGridState,
		tags: ['autodocs'],
		args: { state: 'loading' },
		argTypes: { onRetry: { action: 'retry' }, onClear: { action: 'clear filters' } }
	});
</script>

<Story name="Loading" args={{ state: 'loading' }} />
<Story name="Empty" args={{ state: 'empty' }} />
<Story name="Error" args={{ state: 'error' }} />
