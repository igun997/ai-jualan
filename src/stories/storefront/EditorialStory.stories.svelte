<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EditorialStory from '$lib/components/storefront/homepage/EditorialStory.svelte';
	import { homepageFixture } from '$lib/components/storefront/homepage/fixtures';

	const story = homepageFixture.editorialStories![0]!;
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
