<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import StorefrontPageShell from '$lib/components/storefront/layout/StorefrontPageShell.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Page shell',
		component: StorefrontPageShell,
		tags: ['autodocs'],
		args: { layout: 'contained' },
		argTypes: { layout: { control: 'select', options: ['full', 'contained', 'split'] } }
	});
</script>

<Story name="Full"
	><StorefrontPageShell layout="full"><p class="p-4">Full-width content</p></StorefrontPageShell
	></Story
>
<Story name="Contained"
	><StorefrontPageShell layout="contained"
		><p class="py-4">Contained content</p></StorefrontPageShell
	></Story
>
<Story name="Split"
	><StorefrontPageShell layout="split"
		><p>Primary content</p>
		<p>Supporting content</p></StorefrontPageShell
	></Story
>
