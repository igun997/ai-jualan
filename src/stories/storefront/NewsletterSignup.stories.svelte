<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import NewsletterSignup from '$lib/components/storefront/homepage/NewsletterSignup.svelte';

	const newsletter = {
		title: 'A quieter kind of product note.',
		description: 'New collections, thoughtful arrivals, and useful guides, sent occasionally.',
		placeholder: 'Email address',
		invalidEmailMessage: 'Enter a valid email address.',
		submitLabel: 'Join the list',
		successMessage: 'You are on the list. Watch your inbox for the next considered edit.'
	};
	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Newsletter signup',
		component: NewsletterSignup,
		tags: ['autodocs'],
		args: { newsletter },
		argTypes: { onSubscribe: { action: 'subscribe' } },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Default"><div class="p-6"><NewsletterSignup {newsletter} /></div></Story>
<Story name="Disabled"><div class="p-6"><NewsletterSignup {newsletter} disabled /></div></Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><NewsletterSignup {newsletter} /></div></Story
>
