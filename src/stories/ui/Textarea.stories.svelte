<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import * as Field from '$lib/components/ui/field';
	import { Textarea } from '$lib/components/ui/textarea';
	const { Story } = defineMeta({ title: 'UI/Textarea', tags: ['autodocs'] });
</script>

<Story name="Delivery notes"
	><div class="max-w-lg p-6">
		<Field.Field
			><Field.Label for="notes">Delivery notes</Field.Label><Textarea
				id="notes"
				placeholder="Leave instructions for the courier"
				rows={4}
			/><Field.Description>Optional. Maximum 500 characters.</Field.Description></Field.Field
		>
	</div></Story
>
