<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';

	const { Story } = defineMeta({
		title: 'Storefront/Brand assets',
		parameters: { layout: 'centered' }
	});
</script>

<Story name="Default">
	<div
		class="bg-background flex min-h-72 min-w-72 items-center justify-center rounded-3xl border p-12"
	>
		<img
			src="/brand/svelte-shopframe-logo.png"
			alt="Svelte Shopframe"
			class="size-40"
			width="160"
			height="160"
		/>
	</div>
</Story>

<Story name="Dark surface">
	<div class="bg-foreground flex min-h-72 min-w-72 items-center justify-center rounded-3xl p-12">
		<img
			src="/brand/svelte-shopframe-logo.png"
			alt="Svelte Shopframe"
			class="size-40"
			width="160"
			height="160"
		/>
	</div>
</Story>

<Story name="Favicon scale">
	<div
		class="bg-background flex min-h-40 min-w-40 items-center justify-center rounded-2xl border p-8"
	>
		<img
			src="/brand/svelte-shopframe-favicon-32.png"
			alt="Svelte Shopframe favicon"
			class="size-8"
			width="32"
			height="32"
		/>
	</div>
</Story>
