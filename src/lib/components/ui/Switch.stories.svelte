<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Switch from './Switch.svelte';
	const { Story } = defineMeta({ title: 'UI/Switch', component: Switch, tags: ['autodocs'] });
</script>

<Story name="States">
	<div class="grid max-w-md gap-5 p-6">
		<Switch label="Back in stock alerts" description="Get notified when this item returns." />
		<Switch checked label="Express checkout" />
		<Switch disabled label="Store pickup unavailable" />
		<Switch label="Marketing consent" error="Consent is required for this preference." />
	</div>
</Story>
