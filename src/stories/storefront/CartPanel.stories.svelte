<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CartPanel from '$lib/components/storefront/CartPanel.svelte';
	import { cartActions } from '$lib/stores/cart';
	import { products } from '$lib/components/storefront/fixtures';
	import { Button } from '$lib/components/ui/button';

	const sample = products[0]!;
	const sampleVariantId = sample.variants[0]?.id;
	cartActions.clear();
	cartActions.add({ product: sample, variantId: sampleVariantId });

	const { Story } = defineMeta({
		title: 'Storefront/Cart panel',
		component: CartPanel,
		tags: ['autodocs'],
		args: { checkoutLabel: 'Checkout', checkoutHref: '#' },
		argTypes: {
			checkoutLabel: { control: 'text' },
			checkoutHref: { control: 'text' },
			onCheckout: { action: 'checkout' },
			onRemove: { action: 'remove item' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"><CartPanel checkoutHref="#" /></Story>
<Story name="Interactive"
	><div class="max-w-md p-6">
		<Button onclick={() => cartActions.add({ product: sample, variantId: sampleVariantId })}
			>Add demo item</Button
		><CartPanel checkoutHref="#" />
	</div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="max-w-md p-6"><CartPanel checkoutHref="#" /></div></Story
>
