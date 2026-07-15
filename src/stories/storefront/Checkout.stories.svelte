<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CheckoutSummary from '$lib/components/storefront/checkout/CheckoutSummary.svelte';
	import CouponForm from '$lib/components/storefront/checkout/CouponForm.svelte';
	import ShippingSelector from '$lib/components/storefront/checkout/ShippingSelector.svelte';
	import PaymentSelector from '$lib/components/storefront/checkout/PaymentSelector.svelte';
	import CheckoutSuccess from '$lib/components/storefront/checkout/CheckoutSuccess.svelte';
	import { checkoutActions } from '$lib/stores/checkout';
	const shipping = [
		{
			id: 'standard',
			label: 'Standard',
			description: '3–5 business days',
			price: { amount: 0, currency: 'IDR' as const }
		},
		{
			id: 'express',
			label: 'Express',
			description: 'Next business day',
			price: { amount: 2500000, currency: 'IDR' as const }
		}
	];
	const payments = [
		{ id: 'card', label: 'Card', description: 'Visa, Mastercard, JCB' },
		{ id: 'transfer', label: 'Bank transfer', description: 'Complete payment from your bank app' }
	];
	checkoutActions.setSubtotal({ amount: 9990000, currency: 'IDR' });
	const { Story } = defineMeta({
		title: 'Storefront/Checkout',
		tags: ['autodocs'],
		argTypes: {
			onApply: { action: 'apply coupon' },
			onSelect: { action: 'select option' },
			onContinue: { action: 'continue shopping' }
		},
		parameters: { viewport: { defaultViewport: 'desktop' } }
	});
</script>

<Story name="Checkout"
	><div class="grid max-w-3xl gap-6 p-6">
		<ShippingSelector options={shipping} /><PaymentSelector methods={payments} /><CouponForm
			onApply={(code) =>
				code === 'WELCOME' && checkoutActions.applyCoupon({ amount: 1000000, currency: 'IDR' })}
		/><CheckoutSummary />
	</div></Story
>
<Story name="Success"><div class="p-6"><CheckoutSuccess orderId="#AJ-1024" /></div></Story>
<Story name="Mobile" parameters={{ viewport: { defaultViewport: 'mobile' } }}
	><div class="p-4"><CheckoutSummary /></div></Story
>
