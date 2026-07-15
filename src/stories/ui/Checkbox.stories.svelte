<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import * as Field from '$lib/components/ui/field';

	const { Story } = defineMeta({ title: 'UI/Checkbox', component: Checkbox, tags: ['autodocs'] });
</script>

<Story name="Default"
	><Field.Field orientation="horizontal"
		><Checkbox id="updates" /><Field.Content
			><Field.Label for="updates">Email me product updates</Field.Label><Field.Description
				>One email per week, maximum.</Field.Description
			></Field.Content
		></Field.Field
	></Story
>
<Story name="Checked"
	><Field.Field orientation="horizontal"
		><Checkbox id="saved" checked /><Field.Content
			><Field.Label for="saved">Save this address</Field.Label></Field.Content
		></Field.Field
	></Story
>
<Story name="Disabled"
	><Field.Field orientation="horizontal" data-disabled
		><Checkbox id="unavailable" disabled /><Field.Content
			><Field.Label for="unavailable">Unavailable option</Field.Label></Field.Content
		></Field.Field
	></Story
>
