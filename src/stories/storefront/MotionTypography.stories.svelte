<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import MotionTypography from '$lib/components/storefront/marketing/MotionTypography.svelte';
	const { Story } = defineMeta({
		title: 'Storefront/Motion typography',
		component: MotionTypography,
		tags: ['autodocs'],
		args: { text: 'Objects worth keeping', as: 'h1' },
		argTypes: { text: { control: 'text' }, as: { control: 'select', options: ['h1', 'h2', 'p'] } }
	});
</script>

<Story name="Heading"
	><MotionTypography text="Objects worth keeping" class="font-heading text-5xl" /></Story
>
