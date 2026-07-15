<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EditorialStory from '$lib/components/storefront/homepage/EditorialStory.svelte';

	const story = {
		id: 'craft',
		overline: 'Considered materials',
		title: 'Details worth noticing.',
		description:
			'See construction, material, and care information before a product earns its place.',
		image:
			'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85',
		imageAlt: 'Sunlit room with considered everyday objects',
		href: '#',
		cta: 'See everyday objects'
	};
	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Editorial story',
		component: EditorialStory,
		tags: ['autodocs'],
		args: { story },
		argTypes: { onSelect: { action: 'select story' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Default"><div class="p-6"><EditorialStory {story} /></div></Story>
<Story name="Reversed"
	><div class="p-6"><EditorialStory story={{ ...story, reversed: true }} /></div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><EditorialStory {story} /></div></Story
>
