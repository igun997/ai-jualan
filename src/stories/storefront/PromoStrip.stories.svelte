<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import PromoStrip from '$lib/components/storefront/homepage/PromoStrip.svelte';

	const { Story } = defineMeta({
		title: 'Storefront/Homepage/Promo strip',
		component: PromoStrip,
		tags: ['autodocs'],
		args: { label: 'Complimentary delivery for orders over Rp1.000.000' },
		argTypes: { onSelect: { action: 'select promo' } }
	});
</script>

<Story name="Default" />
<Story name="Without link" args={{ href: undefined }} />
