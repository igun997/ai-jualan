<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Switch } from '$lib/components/ui/switch';
	import * as Field from '$lib/components/ui/field';
	const { Story } = defineMeta({ title: 'UI/Switch', tags: ['autodocs'] });
</script>

<Story name="Stock alerts"
	><div class="max-w-lg p-6">
		<Field.Field orientation="horizontal"
			><Switch id="stock-alert" /><Field.Content
				><Field.Label for="stock-alert">Back in stock alerts</Field.Label><Field.Description
					>Get notified when this item returns.</Field.Description
				></Field.Content
			></Field.Field
		>
	</div></Story
>
