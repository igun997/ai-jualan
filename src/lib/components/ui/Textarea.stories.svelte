<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Textarea from './Textarea.svelte';
	const { Story } = defineMeta({ title: 'UI/Textarea', component: Textarea, tags: ['autodocs'] });
</script>

<Story name="States">
	<div class="grid max-w-md gap-5 p-6">
		<Textarea
			label="Delivery notes"
			placeholder="Leave instructions for courier"
			description="Optional. Maximum 500 characters."
			rows={4}
		/>
		<Textarea disabled label="Order note" value="Order already dispatched." />
		<Textarea
			label="Return reason"
			error="Please describe why you are returning this item."
			rows={4}
		/>
	</div>
</Story>
