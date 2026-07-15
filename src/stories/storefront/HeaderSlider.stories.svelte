<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import HeaderSlider from '$lib/components/storefront/marketing/HeaderSlider.svelte';
	const slides = [
		{
			id: 'weekend',
			overline: 'Spring collection',
			title: 'A slower way to leave town.',
			description: 'Considered essentials for weekends with no fixed itinerary.',
			image:
				'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1600&q=85',
			href: '#',
			cta: 'Explore collection'
		},
		{
			id: 'studio',
			overline: 'New arrivals',
			title: 'Objects for everyday rituals.',
			description: 'Well-made pieces designed to earn their place.',
			image:
				'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85',
			href: '#',
			cta: 'Shop new arrivals'
		}
	];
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
