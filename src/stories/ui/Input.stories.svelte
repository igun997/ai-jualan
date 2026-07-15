<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import * as Field from '$lib/components/ui/field';
	import { Input } from '$lib/components/ui/input';
	import * as InputGroup from '$lib/components/ui/input-group';
	const { Story } = defineMeta({ title: 'UI/Input', component: Input, tags: ['autodocs'] });
</script>

<Story name="Default"
	><div class="max-w-lg p-6">
		<Field.Field
			><Field.Label for="email">Email address</Field.Label><InputGroup.Root
				><InputGroup.Input id="email" type="email" placeholder="you@example.com" /></InputGroup.Root
			><Field.Description>Order updates and receipts.</Field.Description></Field.Field
		>
	</div></Story
>
<Story name="Error"
	><div class="max-w-lg p-6">
		<Field.Field data-invalid
			><Field.Label for="promo">Promo code</Field.Label><InputGroup.Root
				><InputGroup.Input id="promo" value="SPRING" aria-invalid /></InputGroup.Root
			><Field.Error>This code has expired.</Field.Error></Field.Field
		>
	</div></Story
>
