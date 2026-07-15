<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import * as Field from '$lib/components/ui/field';
	const { Story } = defineMeta({ title: 'UI/Checkbox', tags: ['autodocs'] });
</script>

<Story name="Marketing consent"
	><div class="max-w-lg p-6">
		<Field.Field orientation="horizontal"
			><Checkbox id="updates" /><Field.Content
				><Field.Label for="updates">Email me product updates</Field.Label><Field.Description
					>One email per week, maximum.</Field.Description
				></Field.Content
			></Field.Field
		>
	</div></Story
>
