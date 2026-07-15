<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Mail, Search } from 'lucide-svelte';
	import Input from './Input.svelte';
	const { Story } = defineMeta({ title: 'UI/Input', component: Input, tags: ['autodocs'] });
</script>

{#snippet mail()}<Mail class="size-4" />{/snippet}
{#snippet search()}<Search class="size-4" />{/snippet}

<Story name="States">
	<div class="grid max-w-md gap-5 p-6">
		<Input
			label="Email address"
			placeholder="you@example.com"
			type="email"
			leading={mail}
			description="Used for order updates."
		/>
		<Input label="Search products" placeholder="Search catalog" leading={search} />
		<Input disabled label="SKU" value="SKU-1024" />
		<Input label="Promo code" error="This code has expired." value="SPRING" />
	</div>
</Story>
