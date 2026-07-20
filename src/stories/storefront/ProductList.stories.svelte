<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ProductList from '$lib/components/storefront/product/ProductList.svelte';
	import ProductFilters from '$lib/components/storefront/product/ProductFilters.svelte';
	import { products } from '$lib/components/storefront/fixtures';
	const initialFilters = {
		minPrice: 0,
		maxPrice: 20000000,
		minRating: 0,
		categoryIds: [],
		variantId: undefined
	};
	const { Story } = defineMeta({
		title: 'Storefront/Product list',
		component: ProductList,
		tags: ['autodocs'],
		args: { products, filters: initialFilters },
		argTypes: {
			onAddToCart: { action: 'add to cart' },
			onSelect: { action: 'select product' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<script lang="ts">
	let filters = $state({ ...initialFilters });
	const categories = [
		...new Map(products.map((product) => [product.categoryId, product.categoryLabel]))
	].map(([id, label]) => ({ id, label }));
	const variants = [
		...new Map(products.flatMap((product) => product.variants.map(({ id, label }) => [id, label])))
	].map(([id, label]) => ({ id, label }));
</script>

<Story name="Interactive"
	><div class="grid gap-6 p-6">
		<ProductFilters {categories} {variants} bind:filters maxPrice={20000000} /><ProductList
			{products}
			{filters}
		/>
	</div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><ProductList {products} {filters} /></div></Story
>
