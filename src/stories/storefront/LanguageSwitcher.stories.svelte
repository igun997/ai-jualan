<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import LanguageSwitcher from '$lib/components/storefront/LanguageSwitcher.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Language switcher',
		component: LanguageSwitcher,
		tags: ['autodocs']
	});
</script>

<Story
	name="English active"
	args={{ currentPath: '/collections/travel?sort=latest#grid', currentLocale: 'en' }}
/>
<Story
	name="Indonesian active"
	args={{ currentPath: '/collections/travel?sort=latest#grid', currentLocale: 'id' }}
/>
