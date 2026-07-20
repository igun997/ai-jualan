<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CategoryEntryGrid from '$lib/components/storefront/homepage/CategoryEntryGrid.svelte';
	import { homepageFixture } from '$lib/components/storefront/homepage/fixtures';

	const categories = homepageFixture.categories;
	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Category entry grid',
		component: CategoryEntryGrid,
		tags: ['autodocs'],
		args: { title: 'Choose the part your build needs next', categories },
		argTypes: { onSelect: { action: 'select category' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"
	><div class="p-6">
		<CategoryEntryGrid title="Choose the part your build needs next" {categories} />
	</div></Story
>
<Story name="Empty"
	><div class="p-6">
		<CategoryEntryGrid title="Choose the part your build needs next" categories={[]} />
	</div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4">
		<CategoryEntryGrid title="Choose the part your build needs next" {categories} />
	</div></Story
>
