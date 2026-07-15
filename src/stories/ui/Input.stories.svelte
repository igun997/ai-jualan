<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import * as Field from '$lib/components/ui/field';
	import * as InputGroup from '$lib/components/ui/input-group';
	const { Story } = defineMeta({ title: 'UI/Input', tags: ['autodocs'] });
</script>

<Story name="Checkout fields"
	><div class="max-w-lg p-6">
		<Field.Group
			><Field.Field
				><Field.Label for="email">Email address</Field.Label><InputGroup.Root
					><InputGroup.Input
						id="email"
						type="email"
						placeholder="you@example.com"
					/></InputGroup.Root
				><Field.Description>Order updates and receipts.</Field.Description></Field.Field
			><Field.Field data-invalid
				><Field.Label for="promo">Promo code</Field.Label><InputGroup.Root
					><InputGroup.Input id="promo" value="SPRING" aria-invalid /></InputGroup.Root
				><Field.Error>This code has expired.</Field.Error></Field.Field
			></Field.Group
		>
	</div></Story
>
