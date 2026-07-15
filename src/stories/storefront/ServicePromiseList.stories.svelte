<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ServicePromiseList from '$lib/components/storefront/homepage/ServicePromiseList.svelte';
	import type { ServicePromise } from '$lib/components/storefront/homepage/types';

	const promises: ServicePromise[] = [
		{
			id: 'delivery',
			icon: 'delivery',
			title: 'Delivery explained',
			description: 'Clear delivery options appear before checkout.'
		},
		{
			id: 'returns',
			icon: 'returns',
			title: 'Returns without guesswork',
			description: 'Review the return window before you buy.'
		},
		{
			id: 'support',
			icon: 'support',
			title: 'Help when you need it',
			description: 'Support stays close to order decisions.'
		}
	];
	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Service promise list',
		component: ServicePromiseList,
		tags: ['autodocs'],
		args: { promises },
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"><div class="p-6"><ServicePromiseList {promises} /></div></Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><ServicePromiseList {promises} /></div></Story
>
