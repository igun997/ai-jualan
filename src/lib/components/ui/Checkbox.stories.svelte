<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Checkbox from './Checkbox.svelte';
	const { Story } = defineMeta({ title: 'UI/Checkbox', component: Checkbox, tags: ['autodocs'] });
</script>

<Story name="States">
	<div class="grid max-w-md gap-5 p-6">
		<Checkbox label="Email me product updates" description="One email per week, maximum." />
		<Checkbox checked label="Save this address" />
		<Checkbox disabled label="Unavailable option" />
		<Checkbox label="Terms accepted" error="You must accept before checkout." />
	</div>
</Story>
