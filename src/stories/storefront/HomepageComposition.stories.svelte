<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import HomepageComposition from '$lib/components/storefront/homepage/HomepageComposition.svelte';
	import { homepageFixture } from '$lib/components/storefront/homepage/fixtures';

	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Composition',
		component: HomepageComposition,
		tags: ['autodocs'],
		args: { homepage: homepageFixture, productHref: () => '#' },
		argTypes: {
			onHeroSelect: { action: 'select hero' },
			onCategorySelect: { action: 'select category' },
			onEditorialSelect: { action: 'select editorial story' },
			onAddToCart: { action: 'add to cart' },
			onProductSelect: { action: 'select product' },
			onNewsletterSubscribe: { action: 'subscribe' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"
	><HomepageComposition homepage={homepageFixture} productHref={() => '#'} /></Story
>
<Story name="Sparse">
	<HomepageComposition
		homepage={{
			...homepageFixture,
			promo: undefined,
			productRails: homepageFixture.productRails.map((rail) => ({ ...rail, products: [] })),
			editorialStories: undefined,
			servicePromises: undefined,
			newsletter: undefined
		}}
		productHref={() => '#'}
	/>
</Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}>
	<HomepageComposition homepage={homepageFixture} productHref={() => '#'} />
</Story>
