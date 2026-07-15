<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Switch } from '$lib/components/ui/switch';
	import * as Field from '$lib/components/ui/field';

	const { Story } = defineMeta({ title: 'UI/Switch', component: Switch, tags: ['autodocs'] });
</script>

<Story name="Default"
	><Field.Field orientation="horizontal"
		><Switch id="stock-alert" /><Field.Content
			><Field.Label for="stock-alert">Back in stock alerts</Field.Label><Field.Description
				>Get notified when this item returns.</Field.Description
			></Field.Content
		></Field.Field
	></Story
>
<Story name="Checked"
	><Field.Field orientation="horizontal"
		><Switch id="express" checked /><Field.Content
			><Field.Label for="express">Express checkout</Field.Label></Field.Content
		></Field.Field
	></Story
>
<Story name="Disabled"
	><Field.Field orientation="horizontal" data-disabled
		><Switch id="pickup" disabled /><Field.Content
			><Field.Label for="pickup">Store pickup unavailable</Field.Label></Field.Content
		></Field.Field
	></Story
>
