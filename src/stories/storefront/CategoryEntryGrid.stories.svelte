<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CategoryEntryGrid from '$lib/components/storefront/homepage/CategoryEntryGrid.svelte';
	import type { HomepageCategory } from '$lib/components/storefront/homepage/types';

	const categories: HomepageCategory[] = [
		{
			label: 'Travel',
			href: '#',
			image:
				'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
			imageAlt: 'Canvas weekender bag for travel'
		},
		{
			label: 'Footwear',
			href: '#',
			image:
				'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
			imageAlt: 'Red everyday sneaker'
		}
	];
	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Category entry grid',
		component: CategoryEntryGrid,
		tags: ['autodocs'],
		args: { title: 'Start with what you need', categories },
		argTypes: { onSelect: { action: 'select category' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"
	><div class="p-6"><CategoryEntryGrid title="Start with what you need" {categories} /></div></Story
>
<Story name="Empty"
	><div class="p-6">
		<CategoryEntryGrid title="Start with what you need" categories={[]} />
	</div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><CategoryEntryGrid title="Start with what you need" {categories} /></div></Story
>
