<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ReviewList from '$lib/components/storefront/review/ReviewList.svelte';
	const reviews = [
		{
			id: 'review-1',
			productId: 'arunika-p5-1440',
			author: 'Maya Putri',
			avatar: 'https://i.pravatar.cc/80?img=47',
			rating: 5,
			comment: 'Stable performance and clear specifications made this build easy to plan.',
			createdAt: '2 days ago'
		}
	];
	const { Story } = defineMeta({
		title: 'Storefront/Review list',
		component: ReviewList,
		tags: ['autodocs'],
		args: { reviews, showCommentBox: true },
		argTypes: {
			onCommentSubmit: { action: 'submit review' },
			showCommentBox: { control: 'boolean' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"><div class="max-w-2xl p-6"><ReviewList {reviews} /></div></Story>
<Story name="Empty"><div class="max-w-2xl p-6"><ReviewList reviews={[]} /></div></Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><ReviewList {reviews} /></div></Story
>
