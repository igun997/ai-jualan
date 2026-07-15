<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CartPanel from '$lib/components/storefront/CartPanel.svelte';
	import { cartActions } from '$lib/stores/cart';
	import { Button } from '$lib/components/ui/button';
	const sample = {
		id: 'canvas-weekender',
		name: 'Canvas Weekender',
		price: 129,
		image:
			'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=160&q=80'
	};
	cartActions.clear();
	cartActions.add(sample);
	const { Story } = defineMeta({
		title: 'Storefront/Cart panel',
		component: CartPanel,
		tags: ['autodocs'],
		args: { checkoutLabel: 'Checkout' },
		argTypes: {
			checkoutLabel: { control: 'text' },
			onCheckout: { action: 'checkout' },
			onRemove: { action: 'remove item' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Populated"><CartPanel /></Story>
<Story name="Interactive"
	><div class="max-w-md p-6">
		<Button onclick={() => cartActions.add(sample)}>Add demo item</Button><CartPanel />
	</div></Story
>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="max-w-md p-6"><CartPanel /></div></Story
>
