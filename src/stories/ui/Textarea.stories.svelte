<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import * as Field from '$lib/components/ui/field';
	import { Textarea } from '$lib/components/ui/textarea';

	const { Story } = defineMeta({ title: 'UI/Textarea', component: Textarea, tags: ['autodocs'] });
</script>

<Story name="Default"
	><Field.Field
		><Field.Label for="notes">Delivery notes</Field.Label><Textarea
			id="notes"
			placeholder="Leave instructions for the courier"
			rows={4}
		/><Field.Description>Optional. Maximum 500 characters.</Field.Description></Field.Field
	></Story
>
<Story name="Error"
	><Field.Field data-invalid
		><Field.Label for="return-reason">Return reason</Field.Label><Textarea
			id="return-reason"
			aria-invalid
		/><Field.Error>Please describe why you are returning this item.</Field.Error></Field.Field
	></Story
>
<Story name="Disabled"
	><Field.Field data-disabled
		><Field.Label for="order-note">Order note</Field.Label><Textarea
			id="order-note"
			disabled
			value="Order already dispatched."
		/></Field.Field
	></Story
>
