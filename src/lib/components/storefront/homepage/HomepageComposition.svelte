<script lang="ts">
	import type { Product } from '$lib/components/storefront/domain';
	import StorefrontPageShell from '$lib/components/storefront/layout/StorefrontPageShell.svelte';
	import HeaderSlider from '$lib/components/storefront/marketing/HeaderSlider.svelte';
	import CategoryEntryGrid from './CategoryEntryGrid.svelte';
	import EditorialStory from './EditorialStory.svelte';
	import NewsletterSignup from './NewsletterSignup.svelte';
	import ProductRail from './ProductRail.svelte';
	import PromoStrip from './PromoStrip.svelte';
	import ServicePromiseList from './ServicePromiseList.svelte';
	import type {
		EditorialStoryData,
		HomepageCategory,
		HomepageData,
		HomepageHeroSlide
	} from './types';

	interface Props {
		homepage: HomepageData;
		productHref?: (product: Product) => string;
		onHeroSelect?: (slide: HomepageHeroSlide) => void;
		onCategorySelect?: (category: HomepageCategory) => void;
		onEditorialSelect?: (story: EditorialStoryData) => void;
		onAddToCart?: (product: Product) => void;
		onProductSelect?: (product: Product) => void;
		onNewsletterSubscribe?: (email: string) => void;
	}

	let {
		homepage,
		productHref,
		onHeroSelect,
		onCategorySelect,
		onEditorialSelect,
		onAddToCart,
		onProductSelect,
		onNewsletterSubscribe
	}: Props = $props();
</script>

<StorefrontPageShell as="main" layout="full">
	<StorefrontPageShell as="section" layout="contained" class="pt-4">
		<HeaderSlider slides={homepage.heroSlides} onSelect={onHeroSelect} />
	</StorefrontPageShell>
	{#if homepage.promo}
		<StorefrontPageShell layout="contained" class="pt-3">
			<PromoStrip label={homepage.promo.label} href={homepage.promo.href} />
		</StorefrontPageShell>
	{/if}
	<StorefrontPageShell
		as="section"
		layout="contained"
		class="grid gap-16 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pb-20"
	>
		{#if homepage.categories.length}
			<CategoryEntryGrid
				title={homepage.categoryTitle}
				categories={homepage.categories}
				onSelect={onCategorySelect}
			/>
		{/if}
		{#each homepage.productRails.filter((rail) => rail.products.length) as rail (rail.id)}
			<ProductRail {rail} {productHref} {onAddToCart} onSelect={onProductSelect} />
		{/each}
		{#each homepage.editorialStories ?? [] as story (story.id)}
			<EditorialStory {story} onSelect={onEditorialSelect} />
		{/each}
		{#if homepage.servicePromises?.length}
			<ServicePromiseList promises={homepage.servicePromises} />
		{/if}
		{#if homepage.newsletter}
			<NewsletterSignup newsletter={homepage.newsletter} onSubscribe={onNewsletterSubscribe} />
		{/if}
	</StorefrontPageShell>
</StorefrontPageShell>
