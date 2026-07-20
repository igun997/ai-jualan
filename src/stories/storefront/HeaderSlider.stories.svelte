<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import HeaderSlider from '$lib/components/storefront/marketing/HeaderSlider.svelte';
	import { homepageFixture } from '$lib/components/storefront/homepage/fixtures';

	const slides = homepageFixture.heroSlides;
	const { Story } = defineMeta({
		title: 'Storefront/Header slider',
		component: HeaderSlider,
		tags: ['autodocs'],
		args: { slides },
		argTypes: { onSelect: { action: 'select slide' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Default"><div class="p-6"><HeaderSlider {slides} /></div></Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><HeaderSlider {slides} /></div></Story
>
